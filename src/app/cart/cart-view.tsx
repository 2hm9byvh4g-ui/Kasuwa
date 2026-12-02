"use client";
import Link from "next/link";
import { useEffect,useMemo,useState } from "react";
import { readCart,writeCart,type CartItem } from "@/lib/cart";
const money=(kobo:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:2}).format(kobo/100);
export default function CartView(){
 const [items,setItems]=useState<CartItem[]>([]);const [ready,setReady]=useState(false);
 useEffect(()=>{const sync=()=>setItems(readCart());sync();setReady(true);window.addEventListener("storage",sync);window.addEventListener("kasuwa-cart-updated",sync);return()=>{window.removeEventListener("storage",sync);window.removeEventListener("kasuwa-cart-updated",sync)}},[]);
 const total=useMemo(()=>items.reduce((s,x)=>s+x.priceKobo*x.quantity,0),[items]);
 function save(next:CartItem[]){setItems(next);writeCart(next);window.dispatchEvent(new Event("kasuwa-cart-updated"));}
 if(!ready)return <div className="seller-empty">Loading your cart…</div>;
 return <>{items.length?<><div className="cart-lines">{items.map(item=><article className="cart-line" key={item.productId}><div className="cart-line-image">{item.imageUrl?<img src={item.imageUrl} alt=""/>:"📦"}</div><div className="cart-line-info"><b>{item.name}</b><small>{item.shopName}</small><strong>{money(item.priceKobo)}</strong><button className="cart-remove" onClick={()=>save(items.filter(x=>x.productId!==item.productId))}>Remove</button></div><div className="cart-quantity"><button aria-label="Decrease quantity" onClick={()=>save(items.map(x=>x.productId===item.productId?{...x,quantity:Math.max(1,x.quantity-1)}:x))}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" disabled={item.quantity>=50} onClick={()=>save(items.map(x=>x.productId===item.productId?{...x,quantity:Math.min(50,x.quantity+1)}:x))}>＋</button></div><b className="cart-line-total">{money(item.priceKobo*item.quantity)}</b></article>)}</div><aside className="cart-summary"><div><span>Items subtotal</span><b>{money(total)}</b></div><p>Delivery charges, if any, are confirmed separately by the seller. Orders from different shops will be split at checkout.</p><Link className="auth-submit auth-link-button" href="/checkout">Continue to checkout</Link><button className="cart-clear" onClick={()=>save([])}>Clear cart</button></aside></>:<div className="seller-empty"><div>🛒</div><h3>Your cart is empty</h3><p>Browse the marketplace and add something you like.</p><Link className="auth-submit auth-link-button" href="/search">Explore products</Link></div>}</>;
}
