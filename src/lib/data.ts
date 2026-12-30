
import {getSupabase} from "./supabase"; import {seedProducts} from "./seed"; import type {Product} from "./types";
export async function getProducts():Promise<Product[]>{ const sb=getSupabase(); if(sb){ const {data,error}=await sb.from("products").select("*").order("created_at",{ascending:true}); if(!error&&data&&data.length) return data as Product[]; } return seedProducts; }
export async function getProduct(slug:string):Promise<Product|undefined>{ const all=await getProducts(); return all.find(p=>p.slug===slug); }
