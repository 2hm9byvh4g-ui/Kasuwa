import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function createShop(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/sell");

  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const state = String(formData.get("state") || "").trim();
  if (name.length < 2 || name.length > 100) redirect("/sell?error=shop-name");

  const slugBase = name.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
  const slug = `${slugBase || "shop"}-${user.id.slice(0, 8)}`;
  const { error } = await supabase.from("shops").insert({
    owner_user_id: user.id, name, slug, description: description || null,
    phone: phone || null, city: city || null, state: state || null, status: "pending",
  });
  if (error) redirect(`/sell?error=${encodeURIComponent(error.code === "23505" ? "already-exists" : "could-not-create")}`);
  redirect("/sell?created=1");
}

export default async function SellPage({ searchParams }: { searchParams: Promise<{ created?: string; error?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let shop = null;
  if (user) {
    const { data } = await supabase.from("shops").select("name,slug,status,city,state").eq("owner_user_id", user.id).maybeSingle();
    shop = data;
  }

  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link>
      <section className="auth-card seller-onboard">
        <div className="kicker">FOR NIGERIAN BUSINESSES</div>
        <h1>Bring your shop to Kasuwa.</h1>
        <p>Create your seller profile to start the onboarding process. Your shop will remain pending until it is reviewed.</p>
        {!user ? (
          <div className="seller-gate"><p>Sign in or create a free Kasuwa account before opening a shop.</p><Link className="auth-submit auth-link-button" href="/login?next=/sell">Sign in to continue</Link><div className="auth-switch">New here? <Link href="/register">Create an account</Link></div></div>
        ) : shop ? (
          <div className="auth-success"><b>{shop.name}</b><p>Shop status: <strong>{shop.status}</strong></p><p>{[shop.city, shop.state].filter(Boolean).join(", ")}</p><p>Your shop profile has been saved. Product listing tools will be enabled after the next development stage and shop review.</p></div>
        ) : (
          <form action={createShop}>
            <label>Business / shop name<input name="name" required minLength={2} maxLength={100} placeholder="e.g. Amina Fashion House" /></label>
            <label>What do you sell?<textarea name="description" rows={3} maxLength={700} placeholder="Briefly describe your products and business" /></label>
            <label>Business phone number<input name="phone" type="tel" placeholder="e.g. 08012345678" /></label>
            <div className="seller-form-grid"><label>City<input name="city" placeholder="e.g. Kano" /></label><label>State<input name="state" placeholder="e.g. Kano State" /></label></div>
            <button className="auth-submit">Create seller profile</button>
          </form>
        )}
        {params.created === "1" && <div className="auth-success" role="status">Your seller profile was created and is awaiting review.</div>}
        {params.error && <div className="auth-message" role="alert">{params.error === "shop-name" ? "Please enter a shop name between 2 and 100 characters." : params.error === "already-exists" ? "You already have a shop profile." : "We could not create the shop profile. Please try again."}</div>}
        <Link className="auth-back" href="/">← Back to marketplace</Link>
      </section>
    </main>
  );
}
