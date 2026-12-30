import Link from "next/link";
const S=({id,title,children}:{id:string;title:string;children:React.ReactNode})=>(<section id={id} className="scroll-mt-32 bg-white border border-[#e8dcc4] rounded-3xl p-6 sm:p-8"><h2 className="font-serif text-2xl text-[#3b2416]">{title}</h2><div className="mt-3 text-[#5a3d24] leading-relaxed space-y-2">{children}</div></section>);
export default function Aide(){ return <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
 <p className="tracking-[.3em] text-[#b8862b] text-xs">BELORA</p>
 <h1 className="font-serif text-4xl mt-2 text-[#3b2416]">Aide & informations</h1>
 <div className="mt-8 space-y-5">
 <S id="contact" title="Contact"><p>Une question sur un produit ou une commande ? Écrivez-nous sur WhatsApp au <a className="text-[#b8862b] font-semibold" href="https://wa.me/212766981972" target="_blank" rel="noreferrer" dir="ltr">0766981972</a>, 7j/7. Nous sommes basés à Nador – Maroc.</p></S>
 <S id="livraison" title="Livraison & tarifs"><p>Livraison partout au Maroc. Frais de livraison : 35 MAD, offerts dès 3 articles ou 300 MAD d'achat. Paiement en espèces à la réception de votre commande. Retours acceptés sous 14 jours, produits non ouverts.</p></S>
 <S id="guide" title="Guide d'utilisation"><p>Huiles (argan, figue de barbarie) : 2 à 3 gouttes sur peau propre, matin et/ou soir. Sérum vitamine C : avant la crème, le matin, avec protection solaire. Masque ghassoul : pâte à l'eau tiède, 10 minutes, 1 à 2 fois par semaine. Savon noir : sur peau humide au hammam, puis gant kessa.</p></S>
 <S id="faq" title="Questions fréquentes"><p><b>Les produits sont-ils naturels ?</b> Oui, ingrédients naturels sourcés au Maroc, formules propres.</p><p><b>Puis-je payer à la livraison ?</b> Oui, c'est notre mode de paiement principal, partout au Maroc.</p><p><b>Comment créer un compte ?</b> Depuis la page <Link className="text-[#b8862b] font-semibold" href="/compte">Mon compte</Link>, avec Google ou votre e-mail.</p></S>
 <S id="suivi" title="Suivre ma commande"><p>Après votre commande, notre équipe vous appelle pour confirmer avant expédition. Pour toute question sur l'état de votre colis, contactez-nous sur WhatsApp au <a className="text-[#b8862b] font-semibold" href="https://wa.me/212766981972" target="_blank" rel="noreferrer" dir="ltr">0766981972</a> avec votre nom et numéro de téléphone. Si vous avez un compte, votre historique est dans <Link className="text-[#b8862b] font-semibold" href="/compte">Mon compte</Link>.</p></S>
 <S id="confidentialite" title="Confidentialité"><p>Vos données (nom, téléphone, adresse) ne servent qu'à traiter et livrer vos commandes. Elles ne sont ni vendues ni partagées avec des tiers, hors transporteur pour la livraison.</p></S>
 <S id="conditions" title="Conditions"><p>Commande confirmée par appel avant expédition. Paiement à la livraison en espèces. Retours sous 14 jours pour produits non ouverts, frais de retour à la charge du client sauf erreur de notre part.</p></S>
 </div>
</div>; }
