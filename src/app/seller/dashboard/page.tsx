import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(kobo / 100);

export default async function SellerDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/seller/dashboard");

  const { data: shop } = await supabase.from("shops").select("id,name,status,city,state").eq("owner_user_id", user.id).maybeSingle();
  if (!shop) redirect("/sell");

  const { count: pendingOrders } = await supabase.from("orders").select("id", { count: "exact", head: true }).eq("shop_id", shop.id).eq("status", "pending");
  const { count: activeOrders } = await supabase.from("orders").select("id", { count: "exact", head: true }).eq("shop_id", shop.id).in("status", ["seller_confirmed", "processing", "ready_for_pickup"]);
  const { data: products } = await supabase.from("products")
    .select("id,name,price_kobo,status,created_at,inventory(quantity),product_images(image_url)")
    .eq("shop_id", shop.id).order("created_at", { ascending: false }).limit(8);
  const rows = products ?? [];
  const { count: totalCount } = await supabase.from("products").select("id", { count: "exact", head: true }).eq("shop_id", shop.id);
  const { count: draftCount } = await supabase.from("products").select("id", { count: "exact", head: true }).eq("shop_id", shop.id).eq("status", "draft");
  const stockCount = rows.reduce((sum, product) => sum + (product.inventory?.quantity ?? 0), 0);

  return (
    <main className="seller-dashboard">
      <header className="seller-topbar"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><nav><Link href="/">Marketplace</Link><Link href="/account">My account</Link></nav></header>
      <div className="seller-layout">
        <aside className="seller-sidebar"><div className="seller-side-label">SELLER WORKSPACE</div><Link className="seller-side-active" href="/seller/dashboard">Overview</Link><Link href="/seller/products">Products</Link><Link href="/seller/products/new">Add product</Link><Link href="/seller/orders">Orders</Link><Link href="/sell">Shop settings</Link></aside>
        <section className="seller-main">
          <div className="seller-heading"><div><div className="kicker">YOUR BUSINESS AT A GLANCE</div><h1>{shop.name}</h1><p>{[shop.city, shop.state].filter(Boolean).join(", ") || "Location not added"} · Shop status: <strong>{shop.status}</strong></p></div><Link className="auth-submit seller-add-button" href="/seller/products/new">＋ Add a product</Link></div>
          {shop.status !== "active" && <div className="seller-notice"><b>Your shop is awaiting review.</b><span>You can prepare product drafts now. They will not appear publicly until your shop is approved.</span></div>}
          <div className="seller-stats"><article><span>Total products</span><b>{totalCount ?? 0}</b><small>All product drafts and listings</small></article><article><span>Draft products</span><b>{draftCount ?? 0}</b><small>Not published to buyers</small></article><article><span>Units in stock</span><b>{stockCount}</b><small>Across the latest 8 products</small></article><article><span>New orders</span><b>{pendingOrders ?? 0}</b><small>Waiting for your response</small></article><article><span>In progress</span><b>{activeOrders ?? 0}</b><small>Orders being prepared or collected</small></article></div>
          <div className="seller-section-title"><div><h2>Recent products</h2><p>Your latest product records</p></div><Link href="/seller/products">View all →</Link></div>
          {rows.length ? <div className="seller-product-list">{rows.map(product => <article className="seller-product-row" key={product.id}><div className="seller-product-thumb">{product.product_images?.[0]?.image_url ? <img src={product.product_images[0].image_url} alt="" /> : "📦"}</div><div className="seller-product-name"><b>{product.name}</b><small>{naira(product.price_kobo)}</small></div><span className={`seller-status status-${product.status}`}>{product.status}</span><span className="seller-stock">{product.inventory?.quantity ?? 0} in stock</span></article>)}</div> : <div className="seller-empty"><div>📦</div><h3>Your product shelf is empty</h3><p>Add your first product to start building your shop catalogue.</p><Link className="auth-submit auth-link-button" href="/seller/products/new">Add your first product</Link></div>}
          <p className="seller-footnote">Use Orders to confirm purchases, prepare products and mark them ready for pickup.</p>
        </section>
      </div>
    </main>
  );
}
