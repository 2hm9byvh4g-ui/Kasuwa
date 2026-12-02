"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");
  const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
  if (!role) redirect("/");
  return supabase;
}

export async function reviewShop(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("shop_id") ?? "");
  const statusValue = String(formData.get("status") ?? "");
  if (!id || !["active", "suspended", "closed"].includes(statusValue)) redirect("/admin/shops?error=invalid");
  const status = statusValue as "active" | "suspended" | "closed";
  const { error } = await supabase.from("shops").update({ status }).eq("id", id);
  if (error) redirect("/admin/shops?error=save");
  revalidatePath("/admin"); revalidatePath("/admin/shops"); revalidatePath("/seller/dashboard");
  redirect("/admin/shops?saved=1");
}

export async function reviewProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("product_id") ?? "");
  const statusValue = String(formData.get("status") ?? "");
  if (!id || !["active", "rejected", "hidden"].includes(statusValue)) redirect("/admin/products?error=invalid");
  const status = statusValue as "active" | "rejected" | "hidden";
  if (status === "active") {
    const { data: product } = await supabase.from("products").select("id,shops(status)").eq("id", id).maybeSingle();
    if (!product || product.shops?.status !== "active") redirect("/admin/products?error=shop");
  }
  const { error } = await supabase.from("products").update({ status }).eq("id", id);
  if (error) redirect("/admin/products?error=save");
  revalidatePath("/admin"); revalidatePath("/admin/products"); revalidatePath("/seller/products"); revalidatePath("/");
  redirect("/admin/products?saved=1");
}
