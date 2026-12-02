import Link from "next/link";
import CartView from "./cart-view";
export default function CartPage(){return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><Link href="/search">Continue shopping</Link></header><section className="catalog-content"><div className="kicker">YOUR SHOPPING</div><h1>Your cart</h1><p className="catalog-sub">Review your products before checkout.</p><CartView/></section></main>}
