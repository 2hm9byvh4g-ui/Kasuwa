"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
export async function assignCourier(formData:FormData){
 const deliveryId=String(formData.get("delivery_id")??"");
 const courierId=String(formData.get("courier_id")??"");
 if(!/^[0-9a-f-]{36}$/i.test(deliveryId)||!/^[0-9a-f-]{36}$/i.test(courierId))redirect("/admin/deliveries?error=invalid");
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login?next=/admin/deliveries");
 const {error}=await supabase.rpc("admin_assign_delivery",{p_delivery_id:deliveryId,p_courier_user_id:courierId});
 if(error)redirect("/admin/deliveries?error=assignment");
 revalidatePath("/admin/deliveries");revalidatePath("/delivery/dashboard");revalidatePath("/seller/orders");revalidatePath("/orders");
 redirect("/admin/deliveries?assigned=1");
}
