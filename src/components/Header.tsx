
"use client"; import Link from "next/link"; import {useCart} from "./CartContext"; import {useAuth,displayName} from "./AuthContext";
export const Lotus=({className="w-9 h-9"}:{className?:string})=>(<svg viewBox="0 0 100 100" className={className} fill="none" stroke="#b8862b" strokeWidth="4"><path d="M50 15 C60 32 60 48 50 62 C40 48 40 32 50 15Z" fill="#d4af37" fillOpacity=".35"/><path d="M18 38 C34 42 44 52 48 66 C32 64 20 54 18 38Z" fill="#d4af37" fillOpacity=".2"/><path d="M82 38 C66 42 56 52 52 66 C68 64 80 54 82 38Z" fill="#d4af37" fillOpacity=".2"/><path d="M22 74 C38 84 62 84 78 74"/></svg>);
export default function Header(){ const {count}=useCart(); const {user}=useAuth(); return (<>
<div className="bg-[#3b2416] text-[#f5e6c8] text-center text-xs sm:text-sm py-2 px-3 tracking-wide">LIVRAISON GRATUITE DÈS 3 ARTICLES OU 300 MAD • PAIEMENT À LA LIVRAISON PARTOUT AU MAROC</div>
<header className="sticky top-0 z-40 bg-[#fffaf2]/95 backdrop-blur border-b border-[#e8dcc4]"><div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
<Link href="/" className="flex items-center gap-2"><Lotus/><span className="text-2xl font-serif tracking-[.25em] text-[#3b2416]">BELORA</span></Link>
<nav className="hidden md:flex gap-7 text-sm text-[#5a3d24]"><Link href="/" className="hover:text-[#b8862b]">Accueil</Link><Link href="/produits" className="hover:text-[#b8862b]">Boutique</Link><Link href="/#collections" className="hover:text-[#b8862b]">Collections</Link><Link href="/#standards" className="hover:text-[#b8862b]">Nos standards</Link><Link href="/admin" className="hover:text-[#b8862b]">Admin</Link></nav>
<Link href="/compte" className="text-sm text-[#5a3d24] hover:text-[#b8862b] whitespace-nowrap">{user?`Bonjour ${displayName(user).split(" ")[0]}`:"Mon compte"}</Link>
<Link href="/panier" className="relative bg-[#b8862b] text-white px-4 py-2 rounded-full text-sm hover:bg-[#9a6f1f]">Panier{count>0&&<span className="absolute -top-2 -right-2 bg-[#3b2416] text-[#f5e6c8] text-xs w-6 h-6 rounded-full grid place-items-center">{count}</span>}</Link>
</div></header></>); }
