
import type {Product} from "./types";
const P=(id:string,slug:string,name:string,category:string,description:string,price:number,cmp:number|null,stock:number,badge:string|null):Product=>({id,slug,name,category,description,price,compare_at_price:cmp,stock,badge,image_url:null,featured:true});
export const seedProducts:Product[]=[
P("1","huile-argan-pure","Huile d'argan pure 100 ml","Soins visage","Or liquide du Maroc, pressée à froid. Nourrit, régénère et illumine la peau et les cheveux.",149,199,24,"Best-seller"),
P("2","serum-vitamine-c","Sérum vitamine C éclat 30 ml","Soins visage","Concentré éclat anti-taches. Teint lumineux en 14 jours, texture légère non grasse.",189,249,18,"Nouveau"),
P("3","creme-rose-damas","Crème à la rose de Damas 50 ml","Soins visage","Hydratation 48 h à l'eau de rose de Kelaât M'Gouna, peaux sensibles.",129,169,0,"Rupture"),
P("4","masque-argile-ghassoul","Masque ghassoul purifiant 200 g","Soins visage","Argile minérale du Moyen Atlas : purifie, resserre les pores, matifie.",79,99,40,null),
P("5","eau-fleur-oranger","Eau de fleur d'oranger 250 ml","Toniques","Tonique apaisant distillé traditionnellement, parfait après le nettoyage.",59,79,55,"Nouveau"),
P("6","huile-figue-barbarie","Huile de pépins de figue de barbarie 15 ml","Soins visage","L'huile anti-âge la plus précieuse : régénération intense, rides et cernes.",299,399,9,"Premium"),
P("7","savon-noir-beldi","Savon noir beldi à l'eucalyptus 250 g","Corps","Le rituel du hammam : exfolie et adoucit avant le gant kessa.",69,89,60,null),
P("8","beurre-karite","Beurre de karité brut 150 g","Corps","Nutrition intense corps, mains et pointes sèches, 100 % naturel.",99,129,0,"Rupture"),
P("9","rouge-levres-akker","Rouge à lèvres akker fassi","Maquillage","Pigment traditionnel marocain : couleur naturelle longue tenue, lèvres et joues.",89,119,33,"Nouveau"),
P("10","khol-traditionnel","Khôl traditionnel poudre","Maquillage","Regard intense et protection des yeux, formule ancestrale.",75,null,27,null),
P("11","shampoing-henne","Shampoing au henné et romarin 300 ml","Cheveux","Fortifie, apporte volume et brillance, sans sulfates.",95,125,38,null),
P("12","coffret-rituel-belora","Coffret Rituel BELORA","Coffrets","Argan, rose et fleur d'oranger réunis : le cadeau parfait, prêt à offrir.",349,479,12,"Édition limitée"),
];
export const categories=["Tous","Soins visage","Corps","Cheveux","Maquillage","Toniques","Coffrets"];
