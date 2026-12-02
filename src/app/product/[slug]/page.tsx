import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AddToCart from "./add-to-cart";

const money=(kobo:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(kobo/100);

export default async function ProductDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const supabase=await createClient();
 const {data:p}=await supabase.from("products").select("id,name,description,price_kobo,condition,sku,created_at,product_images(image_url,alt_text),inventory(quantity),shops!inner(name,slug,city,state,description,status),categories(name,slug)").eq("slug",slug).eq("status","active").eq("shops.status","active").maybeSingle();
 if(!p) notFound();
 const photo=p.product_images?.[0]?.image_url;
 return <main className="catalog-page"><header className="catalog-header"><Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link><form action="/search" className="catalog-search"><input name="q" placeholder="Search products..." aria-label="Search products"/><button>Search</button></form><Link href="/cart">Cart</Link><Link href="/login">Account</Link></header><div className="product-detail-wrap"><div className="product-breadcrumb"><Link href="/">Home</Link> / {p.categories?.slug?<Link href={`/category/${p.categories.slug}`}>{p.categories.name}</Link>:p.categories?.name||"Products"} / {p.name}</div><section className="product-detail"><div className="product-detail-photo">{photo?<img src={photo} alt={p.product_images?.[0]?.alt_text||p.name}/>:<span>📦</span>}</div><div className="product-detail-info"><div className="kicker">SELLER LISTING</div><h1>{p.name}</h1><div className="product-detail-price">{money(p.price_kobo)}</div><span className="product-condition">{p.condition}</span><span className="product-condition">{(p.inventory?.quantity ?? 0)>0?`${p.inventory?.quantity} available`:"Out of stock"}</span><p className="product-description">{p.description||"The seller has not added a product description yet."}</p><div className="product-seller"><small>SOLD BY</small><b>{p.shops?.name}</b><span>{[p.shops?.city,p.shops?.state].filter(Boolean).join(", ")||"Nigeria"}</span></div><AddToCart item={{productId:p.id,name:p.name,slug,priceKobo:p.price_kobo,imageUrl:photo||null,shopName:p.shops?.name||"KASUWA seller"}} stock={p.inventory?.quantity ?? 0}/><Link className="product-cart-link" href="/cart">View shopping cart</Link><p className="seller-footnote">Cart prices are checked again against the live catalogue when you place an order.</p></div></section></div></main>;
}
