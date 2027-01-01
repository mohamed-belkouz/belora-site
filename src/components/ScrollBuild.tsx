"use client";
import {useEffect,useRef,useState} from "react";
import {useI18n} from "./I18nContext";

/* BELORA scroll-build : le produit s'assemble au fil du scroll
   (page blanche -> flacon -> etiquette -> lotus d'or -> coffret).
   Section homepage placee apres le hero, avant les produits. */

const STEPS={
 fr:[
  {name:"Le vide",text:"Une page blanche. Aucun flacon, aucune étiquette — juste l'idée BELORA, en pointillés.",at:0},
  {name:"Le flacon",text:"Le verre se forme, l'huile ambrée monte dans le flacon, puis le capuchon doré descend se poser.",at:.24},
  {name:"L'étiquette",text:"L'étiquette s'enroule autour du flacon. Le nom BELORA apparaît, prêt à recevoir sa signature.",at:.47},
  {name:"Le lotus d'or",text:"Le lotus doré s'ouvre sur l'étiquette, pétale après pétale. C'est la signature BELORA.",at:.67},
  {name:"Le coffret",text:"Le coffret vert et or se referme autour du flacon. Le produit est prêt.",at:.9}],
 en:[
  {name:"The blank",text:"A blank page. No bottle, no label — just the BELORA idea, in dotted lines.",at:0},
  {name:"The bottle",text:"The glass takes shape, amber oil rises inside, then the gold cap comes down to rest.",at:.24},
  {name:"The label",text:"The label wraps around the bottle. The BELORA name appears, ready for its signature.",at:.47},
  {name:"The gold lotus",text:"The golden lotus opens on the label, petal after petal. That is the BELORA signature.",at:.67},
  {name:"The coffret",text:"The green-and-gold coffret closes around the bottle. The product is ready.",at:.9}],
 ar:[
  {name:"الفراغ",text:"صفحة بيضاء. لا قارورة ولا ملصق — فقط فكرة BELORA بخطوط منقطة.",at:0},
  {name:"القارورة",text:"يتشكل الزجاج، ويرتفع الزيت الكهرماني داخل القارورة، ثم ينزل الغطاء الذهبي ليستقر.",at:.24},
  {name:"الملصق",text:"يلتف الملصق حول القارورة ويظهر اسم BELORA، جاهزًا لتوقيعه.",at:.47},
  {name:"اللوتس الذهبي",text:"يتفتح اللوتس الذهبي على الملصق، بتلة بعد بتلة. هذا هو توقيع BELORA.",at:.67},
  {name:"العلبة",text:"تنغلق العلبة الخضراء والذهبية حول القارورة. المنتج جاهز.",at:.9}]
};
const UI={
 fr:{step:"ÉTAPE",scroll:"Scroll",finaleT:"BELORA, assemblée sous vos yeux",finaleP:"Du vide au coffret, chaque étape du produit se construit au fil du scroll.",replay:"Revoir l'assemblage",goto:"Aller à l'étape",
  cards:[["Le flacon","Verre formé, huile ambrée, capuchon doré posé."],["L'étiquette","Elle s'enroule autour du flacon et porte le nom."],["Le lotus d'or","La signature BELORA s'ouvre, pétale après pétale."],["Le coffret","Le flacon prend place dans son écrin vert et or."]]},
 en:{step:"STEP",scroll:"Scroll",finaleT:"BELORA, assembled before your eyes",finaleP:"From blank to coffret, every step of the product is built as you scroll.",replay:"Watch it again",goto:"Go to step",
  cards:[["The bottle","Glass formed, amber oil, gold cap in place."],["The label","It wraps around the bottle and carries the name."],["The gold lotus","The BELORA signature opens, petal after petal."],["The coffret","The bottle takes its place in its green-and-gold case."]]},
 ar:{step:"الخطوة",scroll:"مرر",finaleT:"BELORA، تُبنى أمام عينيك",finaleP:"من الفراغ إلى العلبة، كل خطوة من المنتج تُبنى أثناء التمرير.",replay:"إعادة المشاهدة",goto:"الذهاب إلى الخطوة",
  cards:[["القارورة","زجاج متشكل، زيت كهرماني، غطاء ذهبي."],["الملصق","يلتف حول القارورة ويحمل الاسم."],["اللوتس الذهبي","توقيع BELORA يتفتح بتلة بعد بتلة."],["العلبة","القارورة تستقر في علبتها الخضراء والذهبية."]]}
};

const clamp=(v:number)=>v<0?0:v>1?1:v;
const seg=(p:number,a:number,b:number)=>clamp((p-a)/(b-a));
const ease=(t:number)=>t*t*(3-2*t);
const easeOut=(t:number)=>1-Math.pow(1-t,3);
const easeBack=(t:number)=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};

export default function ScrollBuild({autoplay=false}:{autoplay?:boolean}={}){
 const {lang}=useI18n();
 const steps=STEPS[lang], ui=UI[lang];
 const rootRef=useRef<HTMLDivElement>(null);
 const [step,setStep]=useState(0);
 const [reduced,setReduced]=useState(false);

 useEffect(()=>{
  const root=rootRef.current; if(!root) return;
  const q=(s:string)=>root.querySelector<HTMLElement|SVGElement>(s);
  const qa=(s:string)=>Array.from(root.querySelectorAll<SVGElement>(s));
  const el={
   space:q(".sb-space")!,stage:q(".sb-stage")!,bgWarm:q(".sb-bg-warm")!,bgDark:q(".sb-bg-dark")!,
   giantFill:q(".sb-giant-fill")!,ghost:q(".sb-ghost")!,bottle:q(".sb-bottle")!,
   liquid:q(".sb-liquid")!,cap:q(".sb-cap")!,label:q(".sb-label")!,lotus:q(".sb-lotus")!,
   lotusSlot:q(".sb-lotus-slot")!,halo:q(".sb-halo")!,boxBack:q(".sb-box-back")!,
   boxFront:q(".sb-box-front")!,flapL:q(".sb-flap-l")!,flapR:q(".sb-flap-r")!,
   shadow:q(".sb-shadow")!,shine:q(".sb-shine")!,hint:q(".sb-hint")!,bar:q(".sb-bar")!
  };
  const petals=qa(".sb-petal"), sparks=qa(".sb-spark");
  const S=(n:Element)=>n as HTMLElement;

  function render(p:number){
   S(el.bgWarm).style.opacity=String(ease(seg(p,.10,.34))*(1-seg(p,.78,.95)));
   S(el.bgDark).style.opacity=String(ease(seg(p,.78,.96)));
   S(el.giantFill).style.opacity=String(seg(p,.55,.9)*.9);
   (el.stage as HTMLElement).dataset.phase=p>.86?"dark":"light";
   const ghostOut=seg(p,.13,.24);
   S(el.ghost).style.opacity=String(.9*(1-ghostOut));
   S(el.ghost).style.transform=`scale(${1+0.02*ghostOut})`;
   const bIn=easeOut(seg(p,.13,.30)), settle=ease(seg(p,.82,.97));
   S(el.bottle).style.opacity=String(bIn);
   S(el.bottle).style.transform=`translateY(${(1-bIn)*46+settle*16}px) scale(${0.94+0.06*bIn-settle*0.035})`;
   el.liquid.setAttribute("y",String(644-292*ease(seg(p,.20,.38))));
   const capT=seg(p,.28,.42);
   S(el.cap).style.transform=`translateY(${-190*(1-easeBack(capT))}px)`;
   S(el.cap).style.opacity=String(seg(p,.28,.33));
   S(el.shadow).style.opacity=String(.10+.10*bIn);
   el.shadow.setAttribute("rx",String(90+52*bIn+settle*36));
   const lT=ease(seg(p,.42,.58));
   S(el.label).style.opacity=String(seg(p,.42,.46));
   S(el.label).style.transform=`scaleX(${Math.max(lT,.001)}) skewY(${(1-lT)*-3}deg)`;
   const lotusT=seg(p,.60,.78);
   S(el.lotus).style.opacity=String(seg(p,.60,.64));
   S(el.lotusSlot).style.opacity=String(1-seg(p,.60,.68));
   petals.forEach((petal,i)=>{
    const t=easeBack(seg(lotusT,i*.13,i*.13+.55));
    petal.style.transform=`scale(${Math.max(t,.001)})`;
    petal.style.transformOrigin="50% 100%";
   });
   S(el.halo).style.opacity=String(seg(p,.62,.8)*(1-seg(p,.9,1)*.4));
   S(el.halo).style.transform=`rotate(${p*40}deg) scale(${0.85+0.15*ease(seg(p,.62,.85))})`;
   const shineT=seg(p,.70,.84);
   S(el.shine).style.opacity=shineT>0&&shineT<1?".55":"0";
   el.shine.setAttribute("x",String(140+300*shineT));
   sparks.forEach((s,i)=>{
    const t=seg(p,.63+i*.02,.8+i*.02);
    s.style.opacity=String(Math.sin(t*Math.PI));
    s.style.transform=`translateY(${-26*t}px) scale(${0.4+0.9*Math.sin(t*Math.PI)})`;
   });
   const boxT=easeOut(seg(p,.80,.96));
   S(el.boxBack).style.opacity=String(seg(p,.80,.86));
   S(el.boxBack).style.transform=`translateY(${(1-boxT)*150}px)`;
   const flap=ease(seg(p,.86,1));
   S(el.flapL).style.transform=`rotate(${-14*flap}deg)`; S(el.flapL).style.transformOrigin="100% 50%";
   S(el.flapR).style.transform=`rotate(${14*flap}deg)`;  S(el.flapR).style.transformOrigin="0% 50%";
   const frontT=easeOut(seg(p,.85,.99));
   S(el.boxFront).style.opacity=String(seg(p,.85,.90));
   S(el.boxFront).style.transform=`translateY(${(1-frontT)*130}px)`;
   S(el.hint).style.opacity=String(1-seg(p,.02,.08));
   S(el.bar).style.width=(p*100)+"%";
   setStep(p<.14?0:p<.40?1:p<.60?2:p<.80?3:4);
  }

  const isReduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setReduced(isReduced);
  if(isReduced){ render(1); return; }
  if(autoplay){
   let raf=0; const start=performance.now(), dur=6500;
   const tick=(now:number)=>{ const p=clamp((now-start)/dur); render(p); if(p<1) raf=requestAnimationFrame(tick); };
   render(0); raf=requestAnimationFrame(tick);
   return ()=>cancelAnimationFrame(raf);
  }
  let ticking=false;
  const onScroll=()=>{
   if(ticking) return; ticking=true;
   requestAnimationFrame(()=>{
    const space=el.space as HTMLElement;
    const total=space.offsetHeight-window.innerHeight;
    const top=space.getBoundingClientRect().top+window.scrollY;
    render(total>0?clamp((window.scrollY-top)/total):0);
    ticking=false;
   });
  };
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  onScroll();
  return ()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);};
 },[autoplay]);

 const goTo=(at:number)=>{
  const space=rootRef.current?.querySelector<HTMLElement>(".sb-space"); if(!space) return;
  const total=space.offsetHeight-window.innerHeight;
  const top=space.getBoundingClientRect().top+window.scrollY;
  window.scrollTo({top:top+total*at,behavior:reduced?"auto":"smooth"});
 };

 return (
 <div ref={rootRef} className={`sb-root${reduced?" sb-reduced":""}${autoplay?" sb-auto":""}`} dir="ltr">
  <div className="sb-space">
   <section className="sb-stage" data-phase="light" aria-label="Assemblage du produit BELORA au défilement">
    <div className="sb-bg sb-bg-blank"/><div className="sb-bg sb-bg-warm"/><div className="sb-bg sb-bg-dark"/>
    <div className="sb-grain"/>
    <div className="sb-giant" aria-hidden="true">BELORA<span className="sb-giant-fill">BELORA</span></div>
    <div className="sb-brandline">BELORA</div>
    <div className="sb-counter">0{step+1} / 05</div>
    <div className="sb-scene">
     <svg viewBox="0 0 600 760" role="img" aria-label="Flacon BELORA qui s'assemble : flacon, étiquette, lotus doré, coffret">
      <defs>
       <linearGradient id="sb-liquid" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a5a14"/><stop offset=".28" stopColor="#d99b2e"/>
        <stop offset=".52" stopColor="#f2c766"/><stop offset=".78" stopColor="#c07f1d"/><stop offset="1" stopColor="#7c4f10"/>
       </linearGradient>
       <linearGradient id="sb-gold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a6414"/><stop offset=".3" stopColor="#d9b455"/>
        <stop offset=".55" stopColor="#f4df9a"/><stop offset=".8" stopColor="#c49a35"/><stop offset="1" stopColor="#7d5a10"/>
       </linearGradient>
       <linearGradient id="sb-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity=".55"/><stop offset=".5" stopColor="#ffffff" stopOpacity=".08"/>
        <stop offset="1" stopColor="#ffffff" stopOpacity=".4"/>
       </linearGradient>
       <linearGradient id="sb-boxg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1d4a38"/><stop offset="1" stopColor="#0c2a1e"/>
       </linearGradient>
       <linearGradient id="sb-labelg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#e9dcbc"/><stop offset=".5" stopColor="#fdf8ea"/><stop offset="1" stopColor="#e3d2ab"/>
       </linearGradient>
       <clipPath id="sb-bottle-clip">
        <path d="M272 300 L272 262 L328 262 L328 300 C362 316 388 340 388 382 L388 612 Q388 644 356 644 L244 644 Q212 644 212 612 L212 382 C212 340 238 316 272 300 Z"/>
       </clipPath>
       <clipPath id="sb-label-clip"><rect x="224" y="398" width="152" height="196" rx="6"/></clipPath>
      </defs>
      <g className="sb-halo" opacity="0">
       <circle cx="300" cy="430" r="205" fill="none" stroke="#c49a35" strokeWidth="1" strokeDasharray="2 7" opacity=".8"/>
       <circle cx="300" cy="430" r="168" fill="none" stroke="#c49a35" strokeWidth="1" opacity=".45"/>
      </g>
      <g className="sb-box-back" opacity="0">
       <polygon className="sb-flap-l" points="152,238 60,168 60,300 152,356" fill="#0e3021"/>
       <polygon className="sb-flap-r" points="448,238 540,168 540,300 448,356" fill="#0e3021"/>
       <rect x="152" y="232" width="296" height="458" rx="14" fill="url(#sb-boxg)"/>
       <rect x="168" y="248" width="264" height="426" rx="9" fill="none" stroke="#c49a35" strokeWidth="1.4" opacity=".85"/>
      </g>
      <ellipse className="sb-shadow" cx="300" cy="668" rx="128" ry="17" fill="#17251e" opacity=".16"/>
      <g className="sb-ghost" fill="none" stroke="#9aa39c" strokeWidth="1.6" strokeDasharray="6 8">
       <path d="M272 300 L272 262 L328 262 L328 300 C362 316 388 340 388 382 L388 612 Q388 644 356 644 L244 644 Q212 644 212 612 L212 382 C212 340 238 316 272 300 Z"/>
       <rect x="256" y="140" width="88" height="108" rx="12"/>
       <line x1="180" y1="668" x2="420" y2="668"/>
      </g>
      <g className="sb-bottle" opacity="0">
       <g clipPath="url(#sb-bottle-clip)">
        <rect className="sb-liquid" x="206" y="352" width="188" height="300" fill="url(#sb-liquid)"/>
        <rect x="206" y="262" width="188" height="390" fill="url(#sb-glass)"/>
        <rect x="232" y="330" width="17" height="300" rx="8" fill="#ffffff" opacity=".5"/>
        <rect x="352" y="345" width="8" height="270" rx="4" fill="#ffffff" opacity=".35"/>
       </g>
       <path d="M272 300 L272 262 L328 262 L328 300 C362 316 388 340 388 382 L388 612 Q388 644 356 644 L244 644 Q212 644 212 612 L212 382 C212 340 238 316 272 300 Z" fill="none" stroke="#a97e24" strokeWidth="2.4"/>
       <rect x="266" y="246" width="68" height="20" rx="5" fill="url(#sb-gold)"/>
       <g className="sb-cap">
        <rect x="254" y="136" width="92" height="116" rx="14" fill="url(#sb-gold)"/>
        <rect x="254" y="136" width="92" height="116" rx="14" fill="none" stroke="#7d5a10" strokeWidth="1.6"/>
        <rect x="270" y="146" width="12" height="96" rx="6" fill="#ffffff" opacity=".45"/>
        <line x1="254" y1="226" x2="346" y2="226" stroke="#7d5a10" strokeWidth="1.4" opacity=".7"/>
       </g>
       <g className="sb-label" opacity="0">
        <rect x="224" y="398" width="152" height="196" rx="6" fill="url(#sb-labelg)" stroke="#b98c2f" strokeWidth="1.6"/>
        <rect x="234" y="408" width="132" height="176" rx="4" fill="none" stroke="#b98c2f" strokeWidth="1"/>
        <circle className="sb-lotus-slot" cx="300" cy="462" r="27" fill="none" stroke="#c9b47e" strokeWidth="1.2" strokeDasharray="3 5"/>
        <text x="300" y="534" textAnchor="middle" fontFamily="Georgia,serif" fontSize="25" letterSpacing="5" fill="#17251e">BELORA</text>
        <text x="300" y="556" textAnchor="middle" fontSize="10.5" letterSpacing="3.4" fill="#8a6414">HUILE PRÉCIEUSE</text>
        <text x="300" y="576" textAnchor="middle" fontSize="10" letterSpacing="2" fill="#6d6250">100 ml</text>
        <g clipPath="url(#sb-label-clip)"><rect className="sb-shine" x="150" y="380" width="46" height="240" fill="#ffffff" opacity="0" transform="skewX(-18)"/></g>
       </g>
       <g className="sb-lotus" opacity="0">
        <g fill="url(#sb-gold)" stroke="#7d5a10" strokeWidth="1.1">
         <path className="sb-petal" d="M300 428 C286 448 286 468 300 486 C314 468 314 448 300 428 Z"/>
         <path className="sb-petal" d="M268 438 C266 460 276 478 296 488 C294 466 284 448 268 438 Z"/>
         <path className="sb-petal" d="M332 438 C334 460 324 478 304 488 C306 466 316 448 332 438 Z"/>
         <path className="sb-petal" d="M246 458 C254 478 272 490 294 492 C284 472 266 460 246 458 Z"/>
         <path className="sb-petal" d="M354 458 C346 478 328 490 306 492 C316 472 334 460 354 458 Z"/>
        </g>
        <path d="M258 500 Q300 516 342 500" fill="none" stroke="#b98c2f" strokeWidth="2.2" strokeLinecap="round"/>
       </g>
      </g>
      <g fill="#e6c97c">
       <circle className="sb-spark" cx="196" cy="360" r="4"/><circle className="sb-spark" cx="408" cy="330" r="3.4"/>
       <circle className="sb-spark" cx="428" cy="470" r="4.4"/><circle className="sb-spark" cx="176" cy="500" r="3.2"/>
       <circle className="sb-spark" cx="238" cy="268" r="3"/><circle className="sb-spark" cx="372" cy="240" r="3.6"/>
      </g>
      <g className="sb-box-front" opacity="0">
       <rect x="152" y="566" width="296" height="124" rx="12" fill="url(#sb-boxg)" stroke="#c49a35" strokeWidth="1.4"/>
       <g fill="url(#sb-gold)">
        <path d="M300 592 C292 604 292 614 300 624 C308 614 308 604 300 592 Z"/>
        <path d="M278 600 C278 612 286 622 297 626 C295 612 288 603 278 600 Z"/>
        <path d="M322 600 C322 612 314 622 303 626 C305 612 312 603 322 600 Z"/>
       </g>
       <text x="300" y="656" textAnchor="middle" fontFamily="Georgia,serif" fontSize="21" letterSpacing="7" fill="#e6c97c">BELORA</text>
      </g>
     </svg>
    </div>
    <div className="sb-caption" aria-live="polite">
     <div className="sb-swap" key={step+lang}>
      <div className="sb-step-no">{ui.step} 0{step+1}</div>
      <h2>{steps[step].name}</h2>
      <p>{steps[step].text}</p>
     </div>
    </div>
    <nav className="sb-rail" aria-label={ui.goto}>
     {steps.map((s,i)=>(
      <button key={i} type="button" className={`sb-dot${i===step?" sb-active":""}`}
       aria-label={`${ui.goto} ${i+1} : ${s.name}`} onClick={()=>goTo(s.at)}>
       <span>{s.name}</span><i/>
      </button>))}
    </nav>
    <div className="sb-hint"><span>{ui.scroll}</span><span className="sb-hint-line"/></div>
    <div className="sb-bar"/>
   </section>
  </div>
  {!autoplay&&<section className="sb-finale">
   <svg className="sb-lotus-mark" viewBox="0 0 120 84" aria-hidden="true">
    <g fill="none" stroke="#e6c97c" strokeWidth="2.4" strokeLinejoin="round">
     <path d="M60 8 C46 30 46 50 60 68 C74 50 74 30 60 8 Z"/>
     <path d="M24 24 C24 48 38 64 56 70 C52 46 40 30 24 24 Z"/>
     <path d="M96 24 C96 48 82 64 64 70 C68 46 80 30 96 24 Z"/>
     <path d="M14 74 Q60 90 106 74"/>
    </g>
   </svg>
   <h2>{ui.finaleT}</h2>
   <p>{ui.finaleP}</p>
   <div className="sb-steps">
    {ui.cards.map(([b,s],i)=>(
     <div key={i}><em>0{i+1}</em><b>{b}</b><span>{s}</span></div>))}
   </div>
   <button className="sb-replay" type="button" onClick={()=>goTo(0)}>{ui.replay}</button>
  </section>}
 </div>
 );
}
