"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
const transitions:Record<string,string[]>={pending:["seller_confirmed","rejected"],seller_confirmed:["processing","cancelled"],processing:["ready_for_pickup","cancelled"]};
export async function updateSellerOrderStatus(formData:FormData){
 const orderId=String(formData.get("order_id")??"");
 const next=String(formData.get("next_status")??"");
 const note=String(formData.get("note")??"").trim().slice(0,300);
 if(!/^[0-9a-f-]{36}$/i.test(orderId)||!["seller_confirmed","processing","ready_for_pickup","rejected","cancelled"].includes(next))redirect("/seller/orders?error=invalid");
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login?next=/seller/orders");
 const {data:order,error:readError}=await supabase.from("orders").select("id,status").eq("id",orderId).maybeSingle();
 if(readError||!order)redirect("/seller/orders?error=notfound");
 if(!transitions[order.status]?.includes(next))redirect("/seller/orders?error=transition");
 const {data,error}=await supabase.rpc("seller_update_order_status",{p_order_id:orderId,p_new_status:next,...(note ? {p_note:note} : {})});
 if(error||!data)redirect("/seller/orders?error=transition");
 revalidatePath("/seller/orders");revalidatePath("/seller/dashboard");revalidatePath("/orders");
 redirect("/seller/orders?updated=1");
}
