import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CheckoutForm from "./checkout-form";
export default async function CheckoutPage({searchParams}:{searchParams:Promise<{error?:string}>}){const {error}=await searchParams;const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login?next=/checkout");return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><Link href="/cart">← Back to cart</Link></header><section className="catalog-content"><div className="kicker">ORDER REVIEW</div><h1>Checkout</h1><p className="catalog-sub">Confirm your delivery details and place your order.</p><CheckoutForm error={error}/></section></main>}
