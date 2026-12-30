"use client"; import {createContext,useContext,useEffect,useState} from "react"; import type {User} from "@supabase/supabase-js"; import {getSupabase,supabaseConfigured} from "@/lib/supabase";
type Ctx={user:User|null;loading:boolean;configured:boolean;signOut:()=>Promise<void>};
const AuthCtx=createContext<Ctx>({user:null,loading:true,configured:supabaseConfigured,signOut:async()=>{}});
export function AuthProvider({children}:{children:React.ReactNode}){ const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true);
useEffect(()=>{ const sb=getSupabase(); if(!sb){setLoading(false);return;}
sb.auth.getSession().then(({data})=>{setUser(data.session?.user??null);setLoading(false);});
const {data:sub}=sb.auth.onAuthStateChange((_e,session)=>{setUser(session?.user??null);setLoading(false);});
return ()=>sub.subscription.unsubscribe(); },[]);
async function signOut(){ const sb=getSupabase(); if(sb) await sb.auth.signOut(); setUser(null); }
return <AuthCtx.Provider value={{user,loading,configured:supabaseConfigured,signOut}}>{children}</AuthCtx.Provider>; }
export const useAuth=()=>useContext(AuthCtx);
export const displayName=(u:User|null)=> u? (u.user_metadata?.full_name||u.user_metadata?.name||u.email?.split("@")[0]||"Mon compte") : "Mon compte";
