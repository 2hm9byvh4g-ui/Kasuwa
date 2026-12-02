"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const fail = (message: string): never => redirect(`/seller/products/new?error=${encodeURIComponent(message)}`);

export async function createProduct(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/seller/products/new");

  const { data: shop } = await supabase.from("shops").select("id,status").eq("owner_user_id", user.id).maybeSingle();
  if (!shop) redirect("/sell");

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const categoryId = String(formData.get("category_id") ?? "").trim();
  const condition = String(formData.get("condition") ?? "new");
  const price = Number(String(formData.get("price") ?? "").replace(/,/g, ""));
  const quantity = Number(String(formData.get("quantity") ?? "0"));
  const photoEntry = formData.get("photo");
  if (photoEntry === null || typeof photoEntry === "string") {
    redirect("/seller/products/new?error=photo");
  }
  const photo = photoEntry;

  if (name.length < 2 || name.length > 180) fail("Enter a product name between 2 and 180 characters.");
  if (!Number.isFinite(price) || price <= 0 || price > 1000000000) fail("Enter a valid price in naira.");
  if (!Number.isSafeInteger(Math.round(price * 100))) fail("The product price is too large.");
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 10000000) fail("Enter a valid stock quantity.");
  if (!["new", "used", "refurbished"].includes(condition)) fail("Choose a valid product condition.");
  if (photo.size === 0) fail("Choose one product photo.");
  if (photo.size > 5 * 1024 * 1024) fail("The photo must be 5 MB or smaller.");
  const mimeToExt: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
  const extension = mimeToExt[photo.type];
  if (!extension) fail("Use a JPG, PNG or WebP product photo.");

  if (categoryId) {
    const { data: category } = await supabase.from("categories").select("id").eq("id", categoryId).eq("is_active", true).maybeSingle();
    if (!category) fail("Choose an available category.");
  }

  const slugBase = name.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100) || "product";
  const productId = crypto.randomUUID();
  const slug = `${slugBase}-${productId.slice(0, 8)}`;
  const { error: productError } = await supabase.from("products").insert({
    id: productId, shop_id: shop.id, category_id: categoryId || null, name, slug,
    description: description || null, sku: sku || null, price_kobo: Math.round(price * 100),
    status: "draft", condition,
  });
  if (productError) fail(productError.code === "23505" ? "This SKU is already in use in your shop." : "We could not save this product. Please try again.");

  const storagePath = `${shop.id}/${productId}/${crypto.randomUUID()}.${extension}`;
  const { error: uploadError } = await supabase.storage.from("product-images").upload(storagePath, photo, { contentType: photo.type, cacheControl: "3600", upsert: false });
  if (uploadError) {
    await supabase.from("products").delete().eq("id", productId);
    fail("The photo could not be uploaded. Check your connection and try again.");
  }

  const { data: publicUrl } = supabase.storage.from("product-images").getPublicUrl(storagePath);
  const { error: imageError } = await supabase.from("product_images").insert({ product_id: productId, image_url: publicUrl.publicUrl, alt_text: name, sort_order: 0 });
  const { error: inventoryError } = await supabase.from("inventory").insert({ product_id: productId, quantity, low_stock_threshold: 5 });
  let movementError = null;
  if (quantity > 0) {
    const movement = await supabase.from("stock_movements").insert({ product_id: productId, changed_by: user.id, quantity_delta: quantity, reason: "opening_stock", note: "Initial stock when product was created" });
    movementError = movement.error;
  }
  if (imageError || inventoryError || movementError) {
    await supabase.storage.from("product-images").remove([storagePath]);
    await supabase.from("products").delete().eq("id", productId);
    fail("We could not finish saving the product. Please try again.");
  }

  revalidatePath("/seller/dashboard");
  revalidatePath("/seller/products");
  redirect("/seller/products/new?created=1");
}
