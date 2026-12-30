
export type Product={id:string;slug:string;name:string;category:string;description:string;price:number;compare_at_price:number|null;stock:number;badge:string|null;image_url:string|null;featured:boolean};
export type CartItem={product:Product;qty:number};
export const fmt=(n:number)=>n.toFixed(2).replace(".",",")+" MAD";
export const productPhotos=new Set(["huile-argan-pure","serum-vitamine-c","creme-rose-damas","masque-argile-ghassoul","eau-fleur-oranger","huile-figue-barbarie","savon-noir-beldi","beurre-karite","rouge-levres-akker","khol-traditionnel","shampoing-henne","coffret-rituel-belora","huile-figue-barbarie-premium-30ml"]);
export const productImage=(p:Product)=>p.image_url||(productPhotos.has(p.slug)?`/images/products/${p.slug}.jpg`:null);
