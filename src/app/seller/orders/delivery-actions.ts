"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
export async function requestOrderDelivery(formData:FormData){
 const orderId=String(formData.get("order_id")??"");
 const carrier=String(formData.get("carrier_name")??"").trim();
 const fee=Number(formData.get("fee_naira")??0);
 if(!/^[0-9a-f-]{36}$/i.test(orderId)||carrier.length<2||carrier.length>100||!Number.isSafeInteger(fee)||fee<0||fee>1000000)redirect("/seller/orders?delivery_error=invalid");
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login?next=/seller/orders");
 const {error}=await supabase.rpc("seller_request_delivery",{p_order_id:orderId,p_carrier_name:carrier,p_fee_kobo:fee*100});
 if(error)redirect("/seller/orders?delivery_error=request");
 revalidatePath("/seller/orders");revalidatePath("/seller/dashboard");revalidatePath("/orders");
 redirect("/seller/orders?delivery_requested=1");
}
