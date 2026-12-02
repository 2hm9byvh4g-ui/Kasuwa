"use client";
import { useState } from "react";
import { CART_STORAGE_KEY, readCart, writeCart, type CartItem } from "@/lib/cart";

export default function AddToCart({ item }: { item: Omit<CartItem,"quantity"> }) {
 const [added,setAdded]=useState(false);
 function add(){
  const cart=readCart(); const existing=cart.find(x=>x.productId===item.productId);
  if(existing){if(existing.quantity>=50)return;existing.quantity+=1;}else cart.push({...item,quantity:1});
  writeCart(cart); window.dispatchEvent(new Event("kasuwa-cart-updated")); setAdded(true); window.setTimeout(()=>setAdded(false),1800);
 }
 return <button type="button" className="auth-submit cart-add-button" onClick={add}>{added?"Added to cart ✓":"Add to cart"}</button>;
}
