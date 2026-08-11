import type { Locale } from './site';
import { getBaseUrl, site, contact } from './site';

export function restaurantJsonLd(locale:Locale){
 const base=getBaseUrl();
 const ar=locale==='ar';
 const sameAs=[contact.instagram,contact.facebook,contact.tiktok].filter(Boolean);
 const restaurant:any={
   '@type':'Restaurant',
   '@id':`${base}/#restaurant`,
   name:site.name,
   alternateName:'N&J',
   url:`${base}/${locale}`,
   image:[`${base}/brand/NJ_book_cover.png`,`${base}/brand/NJ_brand_identity_board.png`],
   description: ar?'مطعم Premium Casual في صافيتا يجمع السوشي والستيك والقريدس التوقيعي والقهوة.':'A premium-casual restaurant in Safita combining sushi, steak, signature shrimp and coffee.',
   servesCuisine:['Sushi','Steakhouse','Seafood','Coffee'],
   priceRange:site.priceRange,
   address:{'@type':'PostalAddress',streetAddress:'South Corniche',addressLocality:'Safita',addressRegion:'Tartus Governorate',addressCountry:'SY'},
   areaServed:{'@type':'City',name:'Safita'},
   hasMenu:`${base}/${locale}/menu`,
   acceptsReservations:true,
   smokingAllowed:true,
   slogan:site.tagline,
   openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'12:00',closes:'00:00'}]
 };
 if(contact.phone) restaurant.telephone=contact.phone;
 if(contact.email) restaurant.email=contact.email;
 if(sameAs.length) restaurant.sameAs=sameAs;
 return {'@context':'https://schema.org','@graph':[
   restaurant,
   {'@type':'CafeOrCoffeeShop','@id':`${base}/#coffee`,name:'N&J Coffee',url:`${base}/${locale}/coffee`,parentOrganization:{'@id':`${base}/#restaurant`},address:{'@type':'PostalAddress',streetAddress:'South Corniche',addressLocality:'Safita',addressRegion:'Tartus Governorate',addressCountry:'SY'},servesCuisine:['Coffee']},
   {'@type':'WebSite','@id':`${base}/#website`,url:base,name:site.name,inLanguage:[locale],potentialAction:{'@type':'SearchAction',target:`${base}/${locale}/ask?q={search_term_string}`, 'query-input':'required name=search_term_string'}}
 ]};
}

export function faqJsonLd(locale:Locale){
 const ar=locale==='ar';
 const qs=ar?[
  ['أين يقع N&J Sushi & Steak؟','في صافيتا – الكورنيش الجنوبي.'],
  ['ما ساعات عمل المطعم؟','شتاءً من 12 ظهرًا حتى 12 ليلًا، وصيفًا من 12 ظهرًا حتى 2 صباحًا.'],
  ['هل يوجد حجز؟','نعم، بنظام بسيط عبر الهاتف أو واتساب أو إنستغرام، مع Upper Dining أكثر خصوصية.'],
  ['ما الطبق المميز؟','N&J Fire Shrimp هو طبق القريدس التوقيعي، إضافة إلى N&J Signature Roll وRibeye.'],
  ['هل توجد أركيلة؟','لا. الأركيلة ممنوعة بالكامل في N&J.']
 ]:[
  ['Where is N&J Sushi & Steak?','On Safita’s South Corniche.'],
  ['What are the restaurant hours?','Winter: 12:00–00:00. Summer: 12:00–02:00.'],
  ['Can I reserve a table?','Yes. Reservations are kept simple through phone, WhatsApp or Instagram, with quieter Upper Dining available.'],
  ['What is the signature dish?','N&J Fire Shrimp is the signature shrimp main, alongside the N&J Signature Roll and Ribeye.'],
  ['Does N&J serve shisha/hookah?','No. Shisha/hookah is not offered at N&J.']
 ];
 return {'@context':'https://schema.org','@type':'FAQPage',mainEntity:qs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};
}

export function breadcrumbJsonLd(locale:Locale, items:{name:string;path:string}[]){
 const base=getBaseUrl();
 return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:`${base}/${locale}${x.path}`}))};
}
