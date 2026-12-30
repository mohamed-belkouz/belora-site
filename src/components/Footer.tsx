
import Link from "next/link"; import {Lotus} from "./Header";
export default function Footer(){ return <footer className="bg-[#3b2416] text-[#e9dcc3] mt-16"><div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-8">
<div><div className="flex items-center gap-2"><Lotus/><span className="text-xl font-serif tracking-[.25em]">BELORA</span></div><p className="mt-3 text-sm opacity-80">Cosmétiques naturels du Maroc : argan, rose de Damas, figue de barbarie. Élégance pure, chaque jour.</p></div>
<div className="text-sm space-y-2"><p className="font-semibold text-[#d4af37]">Boutique</p><Link className="block hover:underline" href="/produits">Tous les produits</Link><Link className="block hover:underline" href="/panier">Panier</Link><Link className="block hover:underline" href="/admin">Espace admin</Link></div>
<div className="text-sm space-y-2"><p className="font-semibold text-[#d4af37]">Support 7j/7</p><p>support@belora.ma</p><p>+212 6 00 00 00 00 (WhatsApp)</p><p>Fès — Maroc</p><p className="opacity-70">Paiement à la livraison • Retours sous 14 jours</p></div>
</div><div className="border-t border-white/10 text-center text-xs py-4 opacity-70">© {new Date().getFullYear()} BELORA — par BELKOUZ Mohamed</div></footer>; }
