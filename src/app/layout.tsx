
import "./globals.css"; import type {Metadata} from "next"; import Header from "@/components/Header"; import Footer from "@/components/Footer"; import {CartProvider} from "@/components/CartContext"; import {AuthProvider} from "@/components/AuthContext";
export const metadata:Metadata={title:"BELORA | Cosmétiques naturels premium au Maroc",description:"Huile d'argan, rose de Damas, figue de barbarie — paiement à la livraison partout au Maroc."};
export default function RootLayout({children}:{children:React.ReactNode}){ return <html lang="fr"><body><AuthProvider><CartProvider><Header/><main className="min-h-[60vh]">{children}</main><Footer/></CartProvider></AuthProvider></body></html>; }
