import type { Metadata } from 'next';
import Image from 'next/image';
import { MenuExplorer } from '@/components/MenuExplorer';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';
import { media } from '@/lib/media';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 const title=ar?'قائمة N&J | سوشي، ستيك وقريدس':'Menu | Sushi, Steak & Signature Shrimp';
 const description=ar?'استكشف قائمة N&J الافتتاحية: سوشي مختار، Ribeye وTenderloin وLamb Chops وN&J Fire Shrimp وN&J Coffee.':'Explore the N&J opening menu: selected sushi, ribeye, tenderloin, lamb chops, N&J Fire Shrimp and coffee.';
 return {title,description,alternates:{canonical:`${base}/${locale}/menu`,languages:{ar:`${base}/ar/menu`,en:`${base}/en/menu`}}};
}

export default async function MenuPage({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'القائمة':'Menu',path:'/menu'}])}/><section className="subhero menu-hero"><div className="menu-hero-media"><Image src={media.sushi.src} alt="Premium sushi presentation" fill priority sizes="100vw"/></div><div className="menu-hero-shade"/><div className="container"><p className="eyebrow">N&amp;J • MENU</p><h1 className="display h1">{ar?'قائمة صغيرة. قرار أقوى.':'A smaller menu. A stronger decision.'}</h1><p className="lead">{ar?'أصناف محدودة ومدروسة حتى تبقى الجودة والسرعة والتكلفة قابلة للضبط. الأسعار الحالية قيم تخطيطية V1 حتى تثبيت تكاليف الموردين قبل الافتتاح.':'A deliberately focused opening menu so quality, speed and food cost remain controllable. Current prices are V1 planning values until supplier costing is finalized.'}</p></div></section><section className="section-tight"><div className="container"><MenuExplorer locale={locale}/></div></section></>;
}
