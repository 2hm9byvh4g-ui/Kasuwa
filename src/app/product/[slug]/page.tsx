import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const money=(kobo:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(kobo/100);

export default async function ProductDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const supabase=await createClient();
 const {data:p}=await supabase.from("products").select("id,name,description,price_kobo,condition,sku,created_at,product_images(image_url,alt_text),shops!inner(name,slug,city,state,description,status),categories(name,slug)").eq("slug",slug).eq("status","active").eq("shops.status","active").maybeSingle();
 if(!p) notFound();
 const photo=p.product_images?.[0]?.image_url;
 return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><form action="/search" className="catalog-search"><input name="q" placeholder="Search products..." aria-label="Search products"/><button>Search</button></form><Link href="/login">Account</Link></header><div className="product-detail-wrap"><div className="product-breadcrumb"><Link href="/">Home</Link> / {p.categories?.slug?<Link href={`/category/${p.categories.slug}`}>{p.categories.name}</Link>:p.categories?.name||"Products"} / {p.name}</div><section className="product-detail"><div className="product-detail-photo">{photo?<img src={photo} alt={p.product_images?.[0]?.alt_text||p.name}/>:<span>📦</span>}</div><div className="product-detail-info"><div className="kicker">SELLER LISTING</div><h1>{p.name}</h1><div className="product-detail-price">{money(p.price_kobo)}</div><span className="product-condition">{p.condition}</span><p className="product-description">{p.description||"The seller has not added a product description yet."}</p><div className="product-seller"><small>SOLD BY</small><b>{p.shops?.name}</b><span>{[p.shops?.city,p.shops?.state].filter(Boolean).join(", ")||"Nigeria"}</span></div><div className="seller-notice"><b>Marketplace preview</b><span>Ordering and payment are not available yet. Contact and delivery options will be added after seller verification and checkout testing.</span></div><Link className="auth-submit auth-link-button" href="/search">Continue browsing</Link></div></section></div></main>;
}
