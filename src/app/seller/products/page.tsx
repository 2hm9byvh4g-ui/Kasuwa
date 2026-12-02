import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(kobo / 100);

export default async function SellerProductsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/seller/products");
  const { data: shop } = await supabase.from("shops").select("id,name").eq("owner_user_id", user.id).maybeSingle();
  if (!shop) redirect("/sell");
  const { data: products } = await supabase.from("products").select("id,name,price_kobo,status,created_at,inventory(quantity),product_images(image_url)").eq("shop_id", shop.id).order("created_at", { ascending: false });

  return <main className="seller-dashboard"><header className="seller-topbar"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><nav><Link href="/seller/dashboard">Dashboard</Link><Link href="/">Marketplace</Link></nav></header><div className="seller-layout"><aside className="seller-sidebar"><div className="seller-side-label">SELLER WORKSPACE</div><Link href="/seller/dashboard">Overview</Link><Link className="seller-side-active" href="/seller/products">Products</Link><Link href="/seller/products/new">Add product</Link><Link href="/sell">Shop settings</Link></aside><section className="seller-main"><div className="seller-heading"><div><div className="kicker">YOUR CATALOGUE</div><h1>Products</h1><p>Manage the products in {shop.name}.</p></div><Link className="auth-submit seller-add-button" href="/seller/products/new">＋ Add product</Link></div>{products?.length ? <div className="seller-product-list">{products.map(product=><article className="seller-product-row" key={product.id}><div className="seller-product-thumb">{product.product_images?.[0]?.image_url ? <img src={product.product_images[0].image_url} alt="" /> : "📦"}</div><div className="seller-product-name"><b>{product.name}</b><small>{naira(product.price_kobo)}</small></div><span className={`seller-status status-${product.status}`}>{product.status}</span><span className="seller-stock">{product.inventory?.[0]?.quantity ?? 0} in stock</span></article>)}</div> : <div className="seller-empty"><div>📦</div><h3>No products yet</h3><p>Your new products will appear here.</p><Link className="auth-submit auth-link-button" href="/seller/products/new">Add a product</Link></div>}</section></div></main>;
