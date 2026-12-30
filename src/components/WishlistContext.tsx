"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
const Ctx=createContext<{ids:string[];toggle:(id:string)=>void;has:(id:string)=>boolean}>({ids:[],toggle:()=>{},has:()=>false});
export function WishlistProvider({children}:{children:ReactNode}){
 const [ids,setIds]=useState<string[]>([]);
 useEffect(()=>{try{const s=localStorage.getItem("belora-wishlist"); if(s) setIds(JSON.parse(s));}catch{}},[]);
 const toggle=(id:string)=>setIds(prev=>{const next=prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]; try{localStorage.setItem("belora-wishlist",JSON.stringify(next));}catch{} return next;});
 return <Ctx.Provider value={{ids,toggle,has:(id)=>ids.includes(id)}}>{children}</Ctx.Provider>;
}
export const useWishlist=()=>useContext(Ctx);
