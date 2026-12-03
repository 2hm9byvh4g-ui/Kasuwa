import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const [shops, products, pendingShops, pendingProducts, orders] = await Promise.all([
    supabase.from("shops").select("id", { count: "exact", head: true }),
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("shops").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("status", "draft"),\n    supabase.from("orders").select("id", { count: "exact", head: true }),
  ]);
  return <><div className="seller-heading"><div><div className="kicker">PLATFORM OPERATIONS</div><h1>Admin overview</h1><p>Review shops and product listings before customers see them.</p></div></div><div className="seller-stats"><article><span>Total shops</span><b>{shops.count ?? 0}</b><small>Registered seller shops</small></article><article><span>Pending shops</span><b>{pendingShops.count ?? 0}</b><small>Waiting for review</small></article><article><span>Draft products</span><b>{pendingProducts.count ?? 0}</b><small>Not published to buyers</small></article><article><span>Total orders</span><b>{orders.count ?? 0}</b><small>Across all shops</small></article></div><div className="seller-section-title"><div><h2>Moderation queue</h2><p>Work through pending approvals</p></div></div><div className="seller-admin-actions"><Link href="/admin/orders"><b>View all customer orders</b><span>{orders.count ?? 0} orders →</span></Link><Link href="/admin/shops"><b>Review shop applications</b><span>{pendingShops.count ?? 0} pending →</span></Link><Link href="/admin/products"><b>Review product listings</b><span>{pendingProducts.count ?? 0} drafts →</span></Link></div><p className="seller-footnote">Admin access is restricted to accounts explicitly assigned the admin role in the database.</p></>;
}
