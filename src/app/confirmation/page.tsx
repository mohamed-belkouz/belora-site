
"use client"; import {Suspense} from "react"; import {useSearchParams} from "next/navigation"; import Link from "next/link"; import {Lotus} from "@/components/Header"; import ScrollBuild from "@/components/ScrollBuild";
function Inner(){ const s=useSearchParams(); return <div className="max-w-3xl mx-auto px-4 py-14 text-center"><div className="grid place-items-center"><Lotus className="w-24 h-24"/></div>
<h1 className="text-4xl font-serif mt-4">Merci ! Commande reçue.</h1>
<p className="mt-4 text-[#5a3d24]">Numéro de commande : <b>{s.get("order")}</b></p>
<div className="mt-8 text-left"><ScrollBuild autoplay/></div><p className="mt-2 text-[#5a3d24]">Nous vous appellerons pour confirmer avant l'expédition. Préparez le montant en espèces à la livraison.</p>
{s.get("demo")==="1"&&<p className="mt-4 text-sm bg-amber-100 border border-amber-300 rounded-xl p-3">Mode démo : Supabase n'est pas encore configuré, la commande n'est pas enregistrée en base. Voir README.</p>}
<Link href="/produits" className="inline-block mt-8 bg-[#b8862b] text-white px-7 py-3 rounded-full font-semibold">Continuer mes achats</Link></div>; }
export default function Page(){ return <Suspense><Inner/></Suspense>; }
