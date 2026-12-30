import {getProducts} from "@/lib/data"; import HomeSections from "@/components/HomeSections";
export const dynamic="force-dynamic";
export default async function Home(){ const products=await getProducts(); const featured=products.filter(p=>p.featured).slice(0,8);
return <HomeSections featured={featured}/>; }
