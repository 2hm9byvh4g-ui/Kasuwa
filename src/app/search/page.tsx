import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const money=(kobo:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(kobo/100);

export default async function SearchPage({searchParams}:{searchParams:Promise<{q?:string}>}){
 const {q=""}=await searchParams;const term=q.trim().slice(0,100);const supabase=await createClient();
 let query=supabase.from("products").select("id,name,slug,price_kobo,condition,product_images(image_url),shops!inner(name,slug,status)").eq("status","active").eq("shops.status","active").order("created_at",{ascending:false}).limit(48);
 if(term) query=query.ilike("name",`%${term.replace(/[%_,]/g," ")}%`);
 const {data:products}=await query;
 return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><form action="/search" className="catalog-search"><input name="q" defaultValue={term} placeholder="Search products..." aria-label="Search products"/><button>Search</button></form><Link href="/login">Account</Link></header><section className="catalog-content"><div className="kicker">KASUWA MARKETPLACE</div><h1>{term? `Search results for “${term}”`:"Explore approved products"}</h1><p className="catalog-sub">{products?.length??0} product{products?.length===1?"":"s"} currently available in the catalogue.</p>{products?.length?<div className="catalog-grid">{products.map(p=><Link className="catalog-card" href={`/product/${p.slug}`} key={p.id}><div className="catalog-image">{p.product_images?.[0]?.image_url?<img src={p.product_images[0].image_url} alt={p.name}/>:<span>📦</span>}</div><div className="catalog-card-body"><small>{p.shops?.name}</small><b>{p.name}</b><strong>{money(p.price_kobo)}</strong><span>{p.condition}</span></div></Link>)}</div>:<div className="seller-empty"><div>🔎</div><h3>{term?"No matching products yet":"The marketplace catalogue is being prepared"}</h3><p>{term?"Try a different product name.":"Approved products will appear here as sellers are onboarded."}</p><Link className="auth-submit auth-link-button" href="/">Back to homepage</Link></div>}</section></main>;
}
