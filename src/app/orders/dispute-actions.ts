"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function openDispute(formData:FormData){const c=await createClient();const {data:{user}}=await c.auth.getUser();if(!user)redirect("/login?next=/orders");const orderId=String(formData.get("order_id")??"");const issue=String(formData.get("issue_type")??"");const description=String(formData.get("description")??"").trim();if(!/^[0-9a-f-]{36}$/i.test(orderId)||!["not_received","wrong_item","damaged_item","seller_unresponsive","refund_request","other"].includes(issue)||description.length<10||description.length>3000)redirect("/orders?dispute_error=invalid");const {error}=await c.from("disputes").insert({order_id:orderId,raised_by:user.id,issue_type:issue,description});if(error)redirect("/orders?dispute_error=save");revalidatePath("/orders");redirect("/orders?dispute_opened=1");}
