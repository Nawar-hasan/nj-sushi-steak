import type { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/site';

export default function robots():MetadataRoute.Robots{
 const base=getBaseUrl();
 return {
  rules:[
   {userAgent:'*',allow:'/'},
   {userAgent:'OAI-SearchBot',allow:'/'},
   {userAgent:'GPTBot',disallow:'/'}
  ],
  sitemap:`${base}/sitemap.xml`,
  host:base
 };
}
