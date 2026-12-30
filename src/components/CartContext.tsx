
"use client"; import {createContext,useContext,useEffect,useState,ReactNode} from "react"; import type {CartItem,Product} from "@/lib/types";
type Ctx={items:CartItem[];add:(p:Product)=>void;remove:(id:string)=>void;setQty:(id:string,q:number)=>void;clear:()=>void;total:number;count:number};
const CartCtx=createContext<Ctx|null>(null);
export function CartProvider({children}:{children:ReactNode}){ const [items,setItems]=useState<CartItem[]>([]);
 useEffect(()=>{try{const s=localStorage.getItem("belora-cart"); if(s) setItems(JSON.parse(s));}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem("belora-cart",JSON.stringify(items));}catch{}},[items]);
 const add=(p:Product)=>setItems(prev=>{const f=prev.find(i=>i.product.id===p.id); return f?prev.map(i=>i.product.id===p.id?{...i,qty:i.qty+1}:i):[...prev,{product:p,qty:1}];});
 const remove=(id:string)=>setItems(prev=>prev.filter(i=>i.product.id!==id));
 const setQty=(id:string,q:number)=>setItems(prev=>q<=0?prev.filter(i=>i.product.id!==id):prev.map(i=>i.product.id===id?{...i,qty:q}:i));
 const clear=()=>setItems([]);
 const total=items.reduce((s,i)=>s+i.product.price*i.qty,0); const count=items.reduce((s,i)=>s+i.qty,0);
 return <CartCtx.Provider value={{items,add,remove,setQty,clear,total,count}}>{children}</CartCtx.Provider>; }
export function useCart(){ const c=useContext(CartCtx); if(!c) throw new Error("cart"); return c; }
