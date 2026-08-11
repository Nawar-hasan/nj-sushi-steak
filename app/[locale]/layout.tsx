import { notFound } from 'next/navigation';
import { ExperienceShell } from '@/components/ExperienceShell';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { locales, type Locale } from '@/lib/site';

export function generateStaticParams(){ return locales.map(locale=>({locale})); }

export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
 const {locale:raw}=await params; if(!locales.includes(raw as Locale)) notFound(); const locale=raw as Locale;
 return <div className={`page-shell ${locale==='ar'?'arabic':''}`} dir={locale==='ar'?'rtl':'ltr'} lang={locale}>
  <ExperienceShell/><Nav locale={locale}/><main>{children}</main><Footer locale={locale}/>
 </div>;
}
