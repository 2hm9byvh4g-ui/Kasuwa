import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: adminRole }] = await Promise.all([
    supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle(),
  ]);

  async function signOut() {
    "use server";
    const client = await createClient();
    await client.auth.signOut();
    redirect("/");
  }

  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link>
      <section className="auth-card">
        <div className="kicker">YOUR KASUWA ACCOUNT</div>
        <h1>Hello, {profile?.display_name || user.email}</h1>
        <p>Your KASUWA shopping and seller account. View purchases or manage your shop below.</p>
        {adminRole && <Link className="auth-submit auth-link-button" href="/admin">Open admin dashboard</Link>}
        {adminRole && <Link className="auth-submit auth-link-button" href="/admin">Open admin dashboard</Link>}
        <Link className="auth-submit auth-link-button" href="/orders">View my orders</Link>
        <Link className="auth-back" href="/cart">Open shopping cart</Link>
        <Link className="auth-submit auth-link-button" href="/sell">Open a seller shop</Link>
        <Link className="auth-back" href="/">Explore marketplace</Link>
        <form action={signOut}><button className="auth-secondary">Sign out</button></form>
      </section>
    </main>
  );
}
