import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");
  const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
  if (!role) redirect("/");
  return <main className="seller-dashboard"><header className="seller-topbar"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><nav><span>ADMINISTRATION</span><Link href="/">Marketplace</Link></nav></header><div className="seller-layout"><aside className="seller-sidebar"><div className="seller-side-label">ADMIN CONTROL</div><Link href="/admin">Overview</Link><Link href="/admin/shops">Shop approvals</Link><Link href="/admin/orders">All orders</Link><Link href="/admin/people">People & permissions</Link><Link href="/admin/products">Product moderation</Link><Link href="/admin/deliveries">Delivery assignments</Link><Link href="/admin/disputes">Complaints & disputes</Link></aside><section className="seller-main">{children}</section></div></main>;
}
