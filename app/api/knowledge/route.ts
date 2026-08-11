import { NextResponse } from 'next/server';
import { site } from '@/lib/site';
import { menu } from '@/lib/menu';
import { articles } from '@/lib/articles';

export const revalidate = 3600;

export async function GET(){
  return NextResponse.json({
    brand: { name: site.name, shortName: site.shortName, tagline: site.tagline, concept: site.concept },
    location: { city: site.city, area: site.area, region: site.region, country: site.country },
    openingDate: site.openingDate,
    hours: site.restaurantHours,
    seating: site.seating,
    cuisines: site.cuisines,
    policies: { shisha: false, smoking: true, reservations: 'phone / WhatsApp / Instagram' },
    signatures: menu.filter(x=>x.signature).map(x=>({id:x.id,name:x.name,description:x.description,price:x.price})),
    guides: articles.map(a=>({slug:a.slug,title:a.title,description:a.description})),
    canonicalPages: ['/ar','/en','/ar/menu','/en/menu','/ar/coffee','/en/coffee','/ar/visit','/en/visit','/ar/ask','/en/ask']
  }, { headers: { 'Cache-Control':'public, s-maxage=3600, stale-while-revalidate=86400' } });
}
