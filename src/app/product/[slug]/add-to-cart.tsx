"use client";
import { useState } from "react";
import { readCart, writeCart, type CartItem } from "@/lib/cart";
export default function AddToCart({ item, stock }: { item: Omit<CartItem,"quantity">; stock: number }) {
 const [added,setAdded]=useState(false);
 function add(){
  const cart=readCart(); const existing=cart.find(x=>x.productId===item.productId);
  const current=existing?.quantity??0;
  if(stock<=current)return;
  if(existing)existing.quantity=Math.min(stock,50,current+1);else cart.push({...item,quantity:1});
  writeCart(cart); window.dispatchEvent(new Event("kasuwa-cart-updated")); setAdded(true); window.setTimeout(()=>setAdded(false),1800);
 }
 return <button type="button" className="auth-submit cart-add-button" onClick={add} disabled={stock<=0}>{stock<=0?"Out of stock":added?"Added to cart ✓":"Add to cart"}</button>;
}
