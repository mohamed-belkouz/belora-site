
import Link from "next/link"; import {getProducts} from "@/lib/data"; import ProductCard from "@/components/ProductCard"; import {Lotus} from "@/components/Header";
export const dynamic="force-dynamic";
export default async function Home(){ const products=await getProducts(); const featured=products.filter(p=>p.featured).slice(0,8);
const trust=[["Livraison rapide","Gratuite dès 3 articles ou 300 MAD, partout au Maroc"],["Retours faciles","Sous 14 jours, sans questions"],["Paiement à la livraison","Payez en espèces à la réception"],["Support 7j/7","Une équipe à votre écoute sur WhatsApp"]];
return <>
<section className="bg-gradient-to-br from-[#fdf6e7] via-[#f7ead0] to-[#eed9ae]"><div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
<div><p className="tracking-[.3em] text-[#b8862b] text-sm">COSMÉTIQUES NATURELS DU MAROC</p>
<h1 className="text-4xl sm:text-6xl font-serif leading-tight mt-4">La beauté pure, <span className="text-[#b8862b]">héritée du Maroc.</span></h1>
<p className="mt-5 text-[#5a3d24] text-lg">Argan pressé à froid, rose de Damas, figue de barbarie : des soins premium, naturels et efficaces, pour une élégance sans effort chaque jour.</p>
<div className="mt-8 flex gap-3 flex-wrap"><Link href="/produits" className="bg-[#3b2416] text-[#f5e6c8] px-7 py-3.5 rounded-full font-semibold hover:bg-[#b8862b]">Découvrir la boutique</Link><Link href="/#collections" className="border border-[#b8862b] text-[#7a5a1e] px-7 py-3.5 rounded-full font-semibold hover:bg-white/60">Collections</Link></div>
<p className="mt-6 text-sm text-[#7a5a1e]">À partir de <b>59,00 MAD</b> • Paiement à la livraison</p></div>
<div className="grid place-items-center"><div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-white/50 border border-[#d4af37]/50 grid place-items-center shadow-xl"><Lotus className="w-48 h-48 sm:w-64 sm:h-64"/></div></div>
</div></section>
<section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-4">{trust.map(([t,d])=><div key={t} className="bg-white border border-[#e8dcc4] rounded-2xl p-5"><h3 className="font-serif text-lg">{t}</h3><p className="text-sm text-[#7a6248] mt-1">{d}</p></div>)}</section>
<section id="collections" className="max-w-7xl mx-auto px-4 py-8"><p className="tracking-[.3em] text-[#b8862b] text-xs">SÉLECTION POUR VOUS</p>
<h2 className="text-3xl sm:text-4xl font-serif mt-2">Collections en vedette</h2><p className="text-[#7a6248] mt-1">Best-sellers et nouveautés</p>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">{featured.map((p,i)=><ProductCard key={p.id} p={p} i={i}/>)}</div>
<div className="text-center mt-10"><Link href="/produits" className="inline-block bg-[#b8862b] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#9a6f1f]">Voir tous les produits</Link></div></section>
<section id="standards" className="bg-[#f7ead0]/60 mt-8"><div className="max-w-7xl mx-auto px-4 py-14 text-center"><p className="tracking-[.3em] text-[#b8862b] text-xs">NOS STANDARDS</p>
<h2 className="text-3xl font-serif mt-2">Chaque produit est choisi pour sa qualité, son confort et son efficacité.</h2>
<p className="max-w-3xl mx-auto mt-4 text-[#5a3d24]">Ingrédients naturels sourcés au Maroc, formules propres, production en petits lots. BELORA, c'est le rituel beauté marocain, élevé au niveau premium.</p></div></section>
</>; }
