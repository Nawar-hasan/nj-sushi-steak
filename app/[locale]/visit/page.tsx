import type { Metadata } from 'next';
import { MapPin, Clock3, CalendarDays, CarFront, Cigarette, Ban } from 'lucide-react';
import { ReservationForm } from '@/components/ReservationForm';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, site, type Locale } from '@/lib/site';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'زيارة N&J والحجز | صافيتا':'Visit & Reserve | N&J Safita',description:ar?'الموقع، ساعات العمل، معلومات الجلوس وطلب حجز طاولة في N&J Sushi & Steak – الكورنيش الجنوبي، صافيتا.':'Location, opening hours, seating information and reservation request for N&J Sushi & Steak on Safita’s South Corniche.',alternates:{canonical:`${base}/${locale}/visit`,languages:{ar:`${base}/ar/visit`,en:`${base}/en/visit`}}};
}
export default async function Visit({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 const facts=[
  [MapPin, ar?'صافيتا – الكورنيش الجنوبي':'Safita — South Corniche'],
  [Clock3, ar?`شتاء ${site.restaurantHours.winter} • صيف ${site.restaurantHours.summer}`:`Winter ${site.restaurantHours.winter} • Summer ${site.restaurantHours.summer}`],
  [CalendarDays, ar?'حجز بسيط عبر واتساب / هاتف / إنستغرام':'Simple reservation via WhatsApp / phone / Instagram'],
  [CarFront, ar?'مساحة صف سيارات أمامية تقارب 10 سيارات مع مساحات قريبة إضافية':'Front parking space for roughly 10 cars with additional nearby parking'],
  [Cigarette, ar?'التدخين مسموح ضمن سياسة المكان والتهوية':'Smoking is permitted within the venue policy and ventilation plan'],
  [Ban, ar?'الأركيلة ممنوعة بالكامل':'No shisha / hookah']
 ];
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'الزيارة والحجز':'Visit & Reserve',path:'/visit'}])}/><section className="subhero"><div className="container"><p className="eyebrow">VISIT • RESERVE • SAFITA</p><h1 className="display h1">{ar?'تعال من أجل الطبق. ارجع من أجل التجربة.':'Come for the plate. Return for the experience.'}</h1><p className="lead">{ar?'نظام الحجز متعمد أن يبقى بسيطًا. لا تطبيق معقد ولا خطوات كثيرة — اختر الوقت والمنطقة وأرسل الطلب.':'Reservations are intentionally simple: no complicated booking stack, just your time, preferred area and a direct request.'}</p></div></section>
 <section className="section-tight"><div className="container concierge"><div className="card"><p className="eyebrow">QUICK FACTS</p><div style={{display:'grid',gap:10,marginTop:20}}>{facts.map(([Icon,text],i)=>{const C=Icon as typeof MapPin;return <div key={i} style={{display:'flex',gap:14,alignItems:'flex-start',padding:'14px 0',borderBottom:'1px solid rgba(255,255,255,.07)'}}><C size={19} color="#d4af37" style={{marginTop:3,flex:'0 0 auto'}}/><span style={{lineHeight:1.7,color:'#d4cec5'}}>{text as string}</span></div>})}</div><div style={{marginTop:28,padding:20,borderRadius:18,background:'rgba(212,175,55,.06)',border:'1px solid rgba(212,175,55,.18)'}}><b className="gold">Upper Dining</b><p className="muted" style={{lineHeight:1.8,marginBottom:0}}>{ar?'أربع طاولات أكثر هدوءًا، مع إمكانية إعطاء طاولتين أولوية للحجوزات المسبقة.':'Four quieter tables, with two able to receive priority for advance reservations.'}</p></div></div><ReservationForm locale={locale}/></div></section></>;
}
