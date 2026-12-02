"use client";
import { useEffect } from "react";
import { CART_STORAGE_KEY } from "@/lib/cart";
export default function ClearCart(){useEffect(()=>{localStorage.removeItem(CART_STORAGE_KEY);window.dispatchEvent(new Event("kasuwa-cart-updated"));},[]);return null;}
