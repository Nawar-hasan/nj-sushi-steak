import type { MetadataRoute } from 'next';
import { getBaseUrl, locales } from '@/lib/site';
import { articles } from '@/lib/articles';

export default function sitemap():MetadataRoute.Sitemap{
 const base=getBaseUrl(); const now=new Date();
 const routes=['','/menu','/coffee','/story','/visit','/ask','/journal'];
 const staticUrls=locales.flatMap(locale=>routes.map(path=>({url:`${base}/${locale}${path}`,lastModified:now,changeFrequency:path===''?'weekly' as const:'monthly' as const,priority: path === '' ? 1 : path === '/menu' ? 0.95 : 0.75,alternates:{languages:{ar:`${base}/ar${path}`,en:`${base}/en${path}`}}})));
 const articleUrls=locales.flatMap(locale=>articles.map(a=>({url:`${base}/${locale}/journal/${a.slug}`,lastModified:now,changeFrequency:'monthly' as const,priority:.7,alternates:{languages:{ar:`${base}/ar/journal/${a.slug}`,en:`${base}/en/journal/${a.slug}`}}})));
 return [...staticUrls,...articleUrls];
}
