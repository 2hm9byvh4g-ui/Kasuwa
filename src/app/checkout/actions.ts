"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
export async function placeOrders(formData:FormData){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login?next=/checkout");
 let items:unknown;
 try{items=JSON.parse(String(formData.get("items_json")??"[]"))}catch{redirect("/checkout?error=cart")}
 if(!Array.isArray(items)||items.length<1||items.length>30)redirect("/checkout?error=cart");
 if(items.some((item)=>!item||typeof item!=="object"||typeof item.productId!=="string"||!Number.isInteger(Number(item.quantity))))redirect("/checkout?error=cart");
 const clean=items.map((item)=>({product_id:String(item.productId),quantity:Number(item.quantity)}));
 if(clean.some(x=>!x.product_id||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>50))redirect("/checkout?error=cart");
 const {data,error}=await supabase.rpc("checkout_create_orders",{
  p_items:clean,
  p_shipping_name:String(formData.get("shipping_name")??""),
  p_shipping_phone:String(formData.get("shipping_phone")??""),
  p_address_line:String(formData.get("address_line")??""),
  p_city:String(formData.get("city")??""),
  p_state:String(formData.get("state")??""),
  p_buyer_note:String(formData.get("buyer_note")??"")
 });
 if(error||!data?.length)redirect("/checkout?error=stock");
 revalidatePath("/account");revalidatePath("/seller/dashboard");revalidatePath("/orders");
 redirect("/checkout/success?orders="+encodeURIComponent(data.map(x=>x.order_id).join(",")));
}
