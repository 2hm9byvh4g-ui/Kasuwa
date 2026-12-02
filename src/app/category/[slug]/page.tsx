import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const money=(kobo:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(kobo/100);

export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const supabase=await createClient();
 const {data:category}=await supabase.from("categories").select("id,name,description").eq("slug",slug).eq("is_active",true).maybeSingle();
 if(!category) notFound();
 const {data:products}=await supabase.from("products").select("id,name,slug,price_kobo,condition,product_images(image_url),shops!inner(name,status)").eq("category_id",category.id).eq("status","active").eq("shops.status","active").order("created_at",{ascending:false}).limit(48);
 return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><form action="/search" className="catalog-search"><input name="q" placeholder="Search products..." aria-label="Search products"/><button>Search</button></form><Link href="/login">Account</Link></header><section className="catalog-content"><div className="kicker">SHOP BY CATEGORY</div><h1>{category.name}</h1><p className="catalog-sub">{category.description||"Explore products listed by independent sellers."}</p>{products?.length?<div className="catalog-grid">{products.map(p=><Link className="catalog-card" href={`/product/${p.slug}`} key={p.id}><div className="catalog-image">{p.product_images?.[0]?.image_url?<img src={p.product_images[0].image_url} alt={p.name}/>:<span>📦</span>}</div><div className="catalog-card-body"><small>{p.shops?.name}</small><b>{p.name}</b><strong>{money(p.price_kobo)}</strong><span>{p.condition}</span></div></Link>)}</div>:<div className="seller-empty"><div>🛍️</div><h3>No products in this category yet</h3><p>Check back as sellers add approved listings.</p><Link className="auth-submit auth-link-button" href="/">Explore other categories</Link></div>}</section></main>;
}
