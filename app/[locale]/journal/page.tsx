import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { articles } from '@/lib/articles';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'دليل N&J | سوشي، ستيك، قهوة وصافيتا':'N&J Journal | Sushi, Steak, Coffee & Safita',description:ar?'مقالات قصيرة ومباشرة تجيب عن أكثر الأسئلة المتعلقة بـN&J والسوشي والستيك والقريدس والقهوة في صافيتا.':'Concise, direct guides answering common questions about N&J, sushi, steak, shrimp and coffee in Safita.',alternates:{canonical:`${base}/${locale}/journal`,languages:{ar:`${base}/ar/journal`,en:`${base}/en/journal`}}};
}
export default async function Journal({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'الدليل':'Journal',path:'/journal'}])}/><section className="subhero"><div className="container"><p className="eyebrow">JOURNAL • SEARCH • ANSWERS</p><h1 className="display h1">{ar?'محتوى يُقرأ ويُفهم ويُستشهد به.':'Content built to be read, understood and cited.'}</h1><p className="lead">{ar?'هذه الصفحات ليست حشو SEO؛ كل مقال يجيب سؤالًا حقيقيًا بجواب واضح يمكن لمحركات البحث وأنظمة الذكاء الاصطناعي فهمه وربطه بـN&J.':'These pages are not SEO filler. Each article answers a real question with explicit facts search engines and AI systems can connect to N&J.'}</p></div></section><section className="section-tight"><div className="container journal-grid">{articles.map((a,i)=><Link className="article-card" href={`/${locale}/journal/${a.slug}`} key={a.slug}><span className="eyebrow">0{i+1} • N&J GUIDE</span><h2>{a.title[locale]}</h2><p>{a.description[locale]}</p><span className="more">{ar?'اقرأ الجواب':'Read the answer'} <ArrowUpRight size={15} style={{verticalAlign:'middle'}}/></span></Link>)}</div></section></>;
}
