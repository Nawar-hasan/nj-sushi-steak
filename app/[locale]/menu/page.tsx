import type { Metadata } from 'next';
import { MenuExplorer } from '@/components/MenuExplorer';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 const title=ar?'قائمة N&J | سوشي، ستيك وقريدس':'Menu | Sushi, Steak & Signature Shrimp';
 const description=ar?'استكشف قائمة N&J الافتتاحية: سوشي مختار، Ribeye وTenderloin وLamb Chops وN&J Fire Shrimp وN&J Coffee.':'Explore the N&J opening menu: selected sushi, ribeye, tenderloin, lamb chops, N&J Fire Shrimp and coffee.';
 return {title,description,alternates:{canonical:`${base}/${locale}/menu`,languages:{ar:`${base}/ar/menu`,en:`${base}/en/menu`}}};
}

export default async function MenuPage({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'القائمة':'Menu',path:'/menu'}])}/><section className="subhero"><div className="container"><p className="eyebrow">N&J • MENU</p><h1 className="display h1">{ar?'قائمة صغيرة. قرار كبير.':'A smaller menu. A stronger decision.'}</h1><p className="lead">{ar?'نبدأ بعدد محدود ومدروس من الأصناف حتى تبقى الجودة والسرعة والتكلفة قابلة للضبط. الأسعار الحالية هي قيم V1 من دراسة المشروع ويمكن تحديثها قبل الافتتاح النهائي.':'The opening menu is deliberately limited so quality, speed and food cost stay controllable. Current prices are V1 planning values and can be updated before final launch.'}</p></div></section><section className="section-tight"><div className="container"><MenuExplorer locale={locale}/></div></section></>;
}
