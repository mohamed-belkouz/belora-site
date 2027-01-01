"use client";
import Link from "next/link"; import ProductCard from "./ProductCard"; import ScrollBuild from "./ScrollBuild"; import {useI18n} from "./I18nContext"; import type {Product} from "@/lib/types";

export default function HomeSections({featured}:{featured:Product[]}){
 const {t}=useI18n();
 return (<>
 <section className="bg-gradient-to-br from-[#fdf6e7] via-[#f7ead0] to-[#f1dfba] overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 grid lg:grid-cols-2 gap-12 items-center">
   <div>
    <span className="inline-flex items-center gap-2 bg-[#3b2416] text-[#f5e6c8] text-[11px] sm:text-xs font-semibold tracking-[.22em] px-4 py-2 rounded-full"><span className="text-[#d4af37]">✦</span>{t.heroBadge}</span>
    <h1 className="mt-7 font-serif text-[42px] leading-[1.08] sm:text-6xl xl:text-[68px] text-[#3b2416]">{t.hero1} {t.hero2} <em className="text-[#a8742f]">{t.hero3}</em> {t.hero4}</h1>
    <p className="mt-6 text-[#5a3d24] text-base sm:text-lg leading-relaxed max-w-xl">{t.heroText}</p>
    <div className="mt-9 flex gap-3 flex-wrap">
      <Link href="/produits" className="bg-[#3b2416] text-[#f5e6c8] px-8 py-4 rounded-full font-semibold hover:bg-[#b8862b] transition shadow-lg shadow-[#3b2416]/20">{t.shopNow}</Link>
      <Link href="/#collections" className="border border-[#c9a35c] text-[#7a5a1e] px-8 py-4 rounded-full font-semibold hover:bg-white/70 transition">{t.explore}</Link>
    </div>
    <p className="mt-7 text-sm text-[#7a5a1e]">{t.from} <b>59,00 MAD</b> • {t.cod}</p>
   </div>
   <div className="belora-hero relative mx-auto w-full max-w-[480px]" onMouseMove={(e)=>{const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;const s=e.currentTarget.style;s.setProperty("--gx",`${x*100}%`);s.setProperty("--gy",`${y*100}%`);s.setProperty("--mx",`${x-.5}`);s.setProperty("--my",`${y-.5}`);s.setProperty("--ry",`${(x-.5)*16}deg`);s.setProperty("--rx",`${(.5-y)*13}deg`);}} onMouseLeave={(e)=>{const s=e.currentTarget.style;s.setProperty("--rx","0deg");s.setProperty("--ry","0deg");s.setProperty("--mx","0");s.setProperty("--my","0");}}>
     <div className="belora-hero-stage relative">
       <div className="belora-hero-back absolute -inset-4 rounded-[2.4rem] bg-gradient-to-br from-[#e9cf9a] via-white/60 to-[#d4af37]/50 border border-[#e8dcc4]"/>
       <div className="belora-hero-frame relative rounded-[2rem] overflow-hidden aspect-[520/620]"><img src="/images/hero.jpg" alt="BELORA — cosmétiques naturels du Maroc" className="belora-hero-img absolute inset-0 w-full h-full object-cover"/><div className="belora-hero-light"/><div className="belora-hero-shine"/></div>
       <div className="belora-hero-card absolute -left-4 sm:-left-10 bottom-10 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-3 py-2.5 shadow-2xl shadow-[#3b2416]/30 border border-[#e8dcc4]">
         <img src="/images/products/huile-argan-pure.jpg" alt="" className="w-11 h-11 rounded-xl object-cover"/>
         <span className="leading-tight"><span className="block font-serif text-sm text-[#3b2416]">Huile d&apos;Argan Pure</span><span className="block text-xs font-bold text-[#b8862b]">dès 59,00 MAD</span></span>
       </div>
       <div className="belora-hero-badge absolute -right-2 sm:-right-6 top-8 rounded-full bg-[#3b2416] text-[#f5e6c8] text-[11px] font-semibold tracking-[.18em] px-4 py-2 shadow-xl shadow-[#3b2416]/40"><span className="text-[#d4af37]">✦</span> 100% NATUREL</div>
       <div className="belora-hero-chip absolute right-4 -bottom-4 rounded-full bg-[#b8862b] text-white text-xs font-bold px-4 py-2 shadow-xl shadow-[#b8862b]/50">Paiement à la livraison</div>
     </div>
   </div>
  </div>
 </section>
 <ScrollBuild/>
 <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
  {t.trust.map(([title,d])=><div key={title} className="bg-white border border-[#e8dcc4] rounded-2xl p-5"><h3 className="font-serif text-lg text-[#3b2416]">{title}</h3><p className="text-sm text-[#7a6248] mt-1">{d}</p></div>)}
 </section>
 <section id="collections" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
  <p className="tracking-[.3em] text-[#b8862b] text-xs">{t.sel}</p>
  <h2 className="text-3xl sm:text-4xl font-serif mt-2 text-[#3b2416]">{t.featured}</h2>
  <p className="text-[#7a6248] mt-1">{t.featuredSub}</p>
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">{featured.map((p,i)=><ProductCard key={p.id} p={p} i={i}/>)}</div>
  <div className="text-center mt-10"><Link href="/produits" className="inline-block bg-[#b8862b] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#9a6f1f] transition">{t.all}</Link></div>
 </section>
 <section id="standards" className="bg-[#f7ead0]/60 mt-8"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 text-center">
  <p className="tracking-[.3em] text-[#b8862b] text-xs">{t.standards}</p>
  <h2 className="text-3xl font-serif mt-2 text-[#3b2416]">{t.standardsT}</h2>
  <p className="max-w-3xl mx-auto mt-4 text-[#5a3d24]">{t.standardsP}</p>
 </div></section>
 </>);
}
