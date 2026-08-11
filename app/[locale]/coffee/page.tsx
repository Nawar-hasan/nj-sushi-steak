import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';
import { menu } from '@/lib/menu';
import { media } from '@/lib/media';
import { BrandLockup } from '@/components/BrandLockup';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'N&J Coffee | قهوة سريعة في صافيتا':'N&J Coffee | Safita',description:ar?'N&J Coffee: قهوة صباحية سريعة للسيارات والطاولات الخارجية ضمن نفس هوية N&J.':'N&J Coffee: quick morning coffee for car-side service and outdoor two-seat tables under the same N&J identity.',alternates:{canonical:`${base}/${locale}/coffee`,languages:{ar:`${base}/ar/coffee`,en:`${base}/en/coffee`}}};
}
export default async function CoffeePage({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const items=menu.filter(x=>x.category==='coffee');
 return <>
  <JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:'N&J Coffee',path:'/coffee'}])}/>
  <section className="coffee-hero"><div className="coffee-hero-media"><Image src={media.coffee.src} alt="Specialty coffee" fill priority sizes="100vw"/></div><div className="coffee-hero-shade"/><div className="container coffee-hero-content"><Reveal><p className="eyebrow">N&amp;J COFFEE • QUICK SERVICE</p><h1 className="display h1">{ar?'الصباح يبدأ قبل المطعم.':'The morning starts before the dining room.'}</h1><p className="lead">{ar?'قسم خارجي مستقل تشغيليًا، يعمل لخدمة السيارات والطاولات الثنائية من دون الحاجة لتشغيل طاقم المطعم الداخلي كاملًا.':'An operationally independent outside coffee layer serving cars and two-seat tables without requiring the full indoor restaurant team.'}</p></Reveal><Reveal delay={.1} className="coffee-hero-lockup"><BrandLockup/><b>COFFEE</b></Reveal></div></section>

  <section className="section-tight"><div className="container coffee-menu-layout">
    <Reveal className="coffee-menu-photo"><Image src={media.coffeeDark.src} alt="Espresso in an elegant dark setting" fill sizes="(max-width:980px) 100vw, 46vw"/><div className="coffee-image-shade"/><div className="coffee-number">N&amp;J</div></Reveal>
    <Reveal delay={.08} className="coffee-menu-list"><p className="eyebrow">COFFEE MENU</p><h2 className="display h3">{ar?'قصيرة، سريعة، ثابتة.':'Short. Fast. Consistent.'}</h2>{items.map(x=><div key={x.id} className="coffee-menu-row"><div><b>{x.name[locale]}</b><div className="muted">{x.description[locale]}</div></div><strong>${x.price?.toFixed(2)}</strong></div>)}</Reveal>
  </div></section>
 </>;
}
