import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';
import { menu } from '@/lib/menu';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'N&J Coffee | قهوة سريعة في صافيتا':'N&J Coffee | Safita',description:ar?'N&J Coffee: قهوة صباحية سريعة للسيارات والطاولات الخارجية ضمن نفس هوية N&J.':'N&J Coffee: quick morning coffee for car-side service and outdoor two-seat tables under the same N&J identity.',alternates:{canonical:`${base}/${locale}/coffee`,languages:{ar:`${base}/ar/coffee`,en:`${base}/en/coffee`}}};
}
export default async function CoffeePage({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const items=menu.filter(x=>x.category==='coffee');
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:'N&J Coffee',path:'/coffee'}])}/><section className="subhero"><div className="container"><p className="eyebrow">N&J COFFEE • QUICK SERVICE</p><h1 className="display h1">{ar?'الصباح يبدأ قبل المطعم.':'The morning starts before the dining room.'}</h1><p className="lead">{ar?'قسم خارجي مستقل تشغيليًا، يعمل لخدمة السيارات والطاولات الثنائية من دون الحاجة لتشغيل طاقم المطعم الداخلي كاملًا.':'An operationally independent outside coffee layer serving cars and two-seat tables without requiring the full indoor restaurant team.'}</p></div></section>
 <section className="section-tight"><div className="container visual-strip"><Reveal className="media-card"><Image src="/brand/NJ_coffee_packaging_design.png" alt="N&J Coffee packaging" fill sizes="65vw"/><div className="media-copy"><p className="eyebrow">BRAND APPLICATION</p><h3>N&J Coffee</h3></div></Reveal><Reveal delay={.08} className="card"><p className="eyebrow">MENU</p>{items.map(x=><div key={x.id} style={{display:'flex',justifyContent:'space-between',gap:20,padding:'18px 0',borderBottom:'1px solid rgba(255,255,255,.08)'}}><div><b>{x.name[locale]}</b><div className="muted" style={{marginTop:5,fontSize:'.85rem'}}>{x.description[locale]}</div></div><b className="gold">${x.price?.toFixed(2)}</b></div>)}</Reveal></div></section></>;
}
