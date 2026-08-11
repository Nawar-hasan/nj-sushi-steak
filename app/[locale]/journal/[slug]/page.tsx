import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles, articleBySlug } from '@/lib/articles';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, locales, type Locale } from '@/lib/site';

export function generateStaticParams(){ return locales.flatMap(locale=>articles.map(a=>({locale,slug:a.slug}))); }

export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{
 const {locale:raw,slug}=await params; const locale=raw as Locale; const a=articleBySlug(slug); if(!a)return{}; const base=getBaseUrl();
 return {title:a.title[locale],description:a.description[locale],keywords:a.keywords,alternates:{canonical:`${base}/${locale}/journal/${slug}`,languages:{ar:`${base}/ar/journal/${slug}`,en:`${base}/en/journal/${slug}`}},openGraph:{type:'article',title:a.title[locale],description:a.description[locale],url:`${base}/${locale}/journal/${slug}`}};
}
export default async function Article({params}:{params:Promise<{locale:string;slug:string}>}){
 const {locale:raw,slug}=await params; const locale=raw as Locale; const found=articleBySlug(slug); if(!found) return notFound(); const a=found; const ar=locale==='ar'; const base=getBaseUrl();
 const articleLd={'@context':'https://schema.org','@type':'Article',headline:a.title[locale],description:a.description[locale],mainEntityOfPage:`${base}/${locale}/journal/${slug}`,author:{'@type':'Organization',name:'N&J Sushi & Steak'},publisher:{'@type':'Organization',name:'N&J Sushi & Steak'},inLanguage:locale,datePublished:'2026-08-11',dateModified:'2026-08-11'};
 return <><JsonLd data={articleLd}/><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'الدليل':'Journal',path:'/journal'},{name:a.title[locale],path:`/journal/${slug}`}])}/><section className="subhero"><div className="container"><p className="eyebrow">N&J JOURNAL</p><h1 className="display h1" style={{maxWidth:1100}}>{a.title[locale]}</h1><p className="lead">{a.description[locale]}</p></div></section><article className="section-tight"><div className="container article-body">{a.body[locale].map(s=><section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}</div></article></>;
}
