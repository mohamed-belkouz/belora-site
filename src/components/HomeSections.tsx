"use client";
import Link from "next/link"; import ProductCard from "./ProductCard"; import {useI18n} from "./I18nContext"; import type {Product} from "@/lib/types";

function HeroVisual(){
 return (<svg viewBox="0 0 520 620" className="w-full h-full" role="img" aria-label="BELORA — argan, rose de Damas, figue de barbarie">
  <defs>
   <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8ecd4"/><stop offset=".55" stopColor="#eed9b4"/><stop offset="1" stopColor="#e2c48d"/></linearGradient>
   <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a22"/><stop offset=".35" stopColor="#d9a84e"/><stop offset=".6" stopColor="#f2d492"/><stop offset="1" stopColor="#96651f"/></linearGradient>
   <linearGradient id="cream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8dcc4"/><stop offset=".5" stopColor="#fffaf2"/><stop offset="1" stopColor="#dcc79a"/></linearGradient>
   <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff3d6"/><stop offset="1" stopColor="#f2d492" stopOpacity="0"/></radialGradient>
  </defs>
  <rect width="520" height="620" fill="url(#bg)"/>
  <path d="M90 620 V210 a170 170 0 0 1 340 0 V620 Z" fill="#fbf1dc"/>
  <path d="M90 620 V210 a170 170 0 0 1 340 0 V620" fill="none" stroke="#d4af37" strokeWidth="3"/>
  <circle cx="355" cy="185" r="130" fill="url(#sun)"/>
  <circle cx="355" cy="185" r="52" fill="#f6dfae"/>
  <path d="M120 620 L330 120 L390 120 L210 620Z" fill="#ffffff" opacity=".18"/>
  <path d="M250 620 L430 150 L465 150 L320 620Z" fill="#ffffff" opacity=".12"/>
  <ellipse cx="260" cy="565" rx="185" ry="26" fill="#c9a35c" opacity=".35"/>
  <g stroke="#7a5a1e" strokeWidth="2">
   <rect x="228" y="250" width="64" height="34" rx="6" fill="#3b2416"/>
   <path d="M238 284 h44 v22 c26 10 40 30 40 62 v150 a24 24 0 0 1-24 24 h-76 a24 24 0 0 1-24-24 V368 c0-32 14-52 40-62Z" fill="url(#glass)"/>
   <rect x="216" y="398" width="88" height="96" rx="10" fill="#fffaf2" stroke="#d4af37"/>
  </g>
  <g fill="none" stroke="#b8862b" strokeWidth="3"><path d="M260 418 c8 12 8 24 0 34 c-8-10-8-22 0-34Z" fill="#d4af37" fillOpacity=".4"/><path d="M236 432 c12 3 19 10 22 20 c-12-1-20-8-22-20Z" fill="#d4af37" fillOpacity=".25"/><path d="M284 432 c-12 3-19 10-22 20 c12-1 20-8 22-20Z" fill="#d4af37" fillOpacity=".25"/></g>
  <text x="260" y="478" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" letterSpacing="4" fill="#3b2416">BELORA</text>
  <g stroke="#7a5a1e" strokeWidth="2">
   <rect x="118" y="452" width="104" height="26" rx="13" fill="#3b2416"/>
   <path d="M112 478 h116 v44 a20 20 0 0 1-20 20 h-76 a20 20 0 0 1-20-20Z" fill="url(#cream)"/>
   <rect x="352" y="420" width="34" height="24" rx="5" fill="#3b2416"/>
   <path d="M358 444 h22 v14 c14 6 22 18 22 36 v28 a20 20 0 0 1-20 20 h-26 a20 20 0 0 1-20-20 v-28 c0-18 8-30 22-36Z" fill="url(#glass)" opacity=".92"/>
  </g>
  <g>
   <circle cx="140" cy="410" r="26" fill="#d98a94"/><circle cx="118" cy="426" r="19" fill="#e8a7ae"/><circle cx="162" cy="428" r="18" fill="#c96f7d"/>
   <path d="M140 436 q-6 34-22 52 M150 438 q10 30 4 54" stroke="#6d7c4f" strokeWidth="4" fill="none"/>
   <ellipse cx="104" cy="486" rx="24" ry="10" fill="#7d8c5c" transform="rotate(-28 104 486)"/>
   <ellipse cx="176" cy="492" rx="24" ry="10" fill="#93a46e" transform="rotate(24 176 492)"/>
   <ellipse cx="412" cy="540" rx="30" ry="15" fill="#8a9a5b"/><ellipse cx="386" cy="552" rx="24" ry="12" fill="#a3b47a"/>
   <circle cx="424" cy="522" r="10" fill="#b5533c"/><circle cx="398" cy="534" r="8" fill="#c96a4a"/>
   <circle cx="96" cy="548" r="13" fill="#8a5a22"/><circle cx="122" cy="558" r="10" fill="#a8742f"/><circle cx="76" cy="562" r="9" fill="#c9973f"/>
  </g>
 </svg>);
}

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
   <div className="relative mx-auto w-full max-w-[480px]">
     <div className="absolute -inset-3 rounded-[2.2rem] bg-white/50 border border-[#e8dcc4]"/>
     <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#b8862b]/25 aspect-[520/620]"><HeroVisual/></div>
   </div>
  </div>
 </section>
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
