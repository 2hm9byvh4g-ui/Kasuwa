"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
export async function updateDeliveryStatus(formData:FormData){
 const id=String(formData.get("delivery_id")??"");const status=String(formData.get("next_status")??"");const note=String(formData.get("note")??"").trim().slice(0,300);
 if(!/^[0-9a-f-]{36}$/i.test(id)||!["accepted","picked_up","in_transit","delivered","failed","returned"].includes(status))redirect("/delivery/dashboard?error=invalid");
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login?next=/delivery/dashboard");
 const {error}=await supabase.rpc("courier_update_delivery_status",{p_delivery_id:id,p_next_status:status,...(note ? { p_note: note } : {})});
 if(error)redirect("/delivery/dashboard?error=transition");
 revalidatePath("/delivery/dashboard");revalidatePath("/orders");revalidatePath("/seller/orders");
 redirect("/delivery/dashboard?updated=1");
}
