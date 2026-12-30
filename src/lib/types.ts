
export type Product={id:string;slug:string;name:string;category:string;description:string;price:number;compare_at_price:number|null;stock:number;badge:string|null;image_url:string|null;featured:boolean};
export type CartItem={product:Product;qty:number};
export const fmt=(n:number)=>n.toFixed(2).replace(".",",")+" MAD";
