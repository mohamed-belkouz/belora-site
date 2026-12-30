
import {NextResponse} from "next/server"; import {createClient} from "@supabase/supabase-js";
export async function POST(req:Request){ const body=await req.json();
if(!body.customer_name||!body.phone||!body.city||!Array.isArray(body.items)||body.items.length===0) return NextResponse.json({error:"Champs manquants"},{status:400});
const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const service=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!url||!service){ return NextResponse.json({order_id:"DEMO-"+Date.now().toString(36).toUpperCase(),demo:true}); }
const sb=createClient(url,service);
let userId:string|null=null; const auth=req.headers.get("authorization");
if(auth?.startsWith("Bearer ")){ const {data}=await sb.auth.getUser(auth.slice(7)); userId=data.user?.id??null; }
const {data:order,error}=await sb.from("orders").insert({user_id:userId,customer_name:body.customer_name,phone:body.phone,city:body.city,address:body.address,notes:body.notes||null,subtotal:body.subtotal,shipping:body.shipping,total:body.total,status:"nouvelle"}).select("id").single();
if(error) return NextResponse.json({error:error.message},{status:500});
const items=body.items.map((i:any)=>({order_id:order.id,product_id:/^[0-9a-f-]{36}$/i.test(i.product_id)?i.product_id:null,product_name:i.name,unit_price:i.price,qty:i.qty}));
const {error:e2}=await sb.from("order_items").insert(items); if(e2) return NextResponse.json({error:e2.message},{status:500});
return NextResponse.json({order_id:order.id,demo:false}); }
