
"use client"; import {useCart} from "@/components/CartContext"; import type {Product} from "@/lib/types"; import {useRouter} from "next/navigation";
export default function AddButton({p}:{p:Product}){ const {add}=useCart(); const r=useRouter();
return <div className="flex gap-3 mt-6"><button disabled={p.stock<=0} onClick={()=>add(p)} className="px-7 py-3.5 rounded-full bg-white border border-[#3b2416] font-semibold disabled:opacity-40">Ajouter au panier</button>
<button disabled={p.stock<=0} onClick={()=>{add(p);r.push("/commande");}} className="px-7 py-3.5 rounded-full bg-[#b8862b] text-white font-semibold hover:bg-[#9a6f1f] disabled:opacity-40">Commander maintenant</button></div>; }
