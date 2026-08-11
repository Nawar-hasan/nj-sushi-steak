import type { Metadata } from 'next';
import { Concierge } from '@/components/Concierge';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'اسأل N&J | أسئلة المطعم والقائمة والحجز':'Ask N&J | Restaurant FAQ & Concierge',description:ar?'إجابات مباشرة عن موقع N&J، ساعات العمل، الحجز، السوشي، الستيك، القريدس والقهوة.':'Direct answers about N&J location, hours, reservations, sushi, steak, shrimp and coffee.',alternates:{canonical:`${base}/${locale}/ask`,languages:{ar:`${base}/ar/ask`,en:`${base}/en/ask`}}};
}
export default async function Ask({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{q?:string}>}){
 const {locale:raw}=await params; const {q=''}=await searchParams; const locale=raw as Locale; const ar=locale==='ar';
 const faqs=ar?[
  ['أين يقع N&J؟','في صافيتا – الكورنيش الجنوبي.'],
  ['ما ساعات عمل المطعم؟','شتاءً من 12 ظهرًا حتى 12 ليلًا، وصيفًا من 12 ظهرًا حتى 2 صباحًا.'],
  ['هل يوجد حجز؟','نعم. الحجز بسيط عبر الهاتف أو واتساب أو إنستغرام، مع Upper Dining أكثر هدوءًا.'],
  ['ما أشهر أطباق N&J؟','N&J Signature Roll وN&J Ribeye وN&J Fire Shrimp هي الأطباق التوقيعية الأساسية في النسخة الافتتاحية.'],
  ['هل السوشي كله نيء؟','لا. توجد خيارات مطبوخة مثل Crispy Shrimp وTempura Shrimp، بينما السلمون النيء مرتبط بتوفر توريد موثق وسلسلة تبريد مناسبة.'],
  ['هل يوجد أركيلة؟','لا. الأركيلة ممنوعة بالكامل.'],
  ['هل N&J Coffee مطعم منفصل؟','لا. هو قسم قهوة سريع تحت نفس العلامة، ويمكن تشغيله صباحًا بشكل مستقل عن طاقم المطعم الداخلي.']
 ]:[
  ['Where is N&J?','On Safita’s South Corniche.'],
  ['What are the restaurant hours?','Winter: 12:00–00:00. Summer: 12:00–02:00.'],
  ['Can I reserve a table?','Yes. Reservations are simple through phone, WhatsApp or Instagram, with quieter Upper Dining available.'],
  ['What are the N&J signature dishes?','The opening signatures are the N&J Signature Roll, N&J Ribeye and N&J Fire Shrimp.'],
  ['Is all sushi raw?','No. Cooked options include Crispy Shrimp and Tempura Shrimp, while raw salmon service depends on documented supply and proper cold-chain controls.'],
  ['Does N&J have shisha/hookah?','No. Shisha/hookah is not offered.'],
  ['Is N&J Coffee a separate brand?','No. It is a quick-service coffee layer under the same N&J brand and can operate in the morning independently of the full indoor restaurant team.']
 ];
 return <><JsonLd data={faqJsonLd(locale)}/><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'اسأل N&J':'Ask N&J',path:'/ask'}])}/><section className="subhero"><div className="container"><p className="eyebrow">ANSWER ENGINE • FAQ • CONCIERGE</p><h1 className="display h1">{ar?'جواب مباشر، بدون لف ودوران.':'Direct answers. No hunting around.'}</h1><p className="lead">{ar?'صممنا هذه الصفحة لتكون مفهومة للزبون ولمحركات البحث وأنظمة البحث بالذكاء الاصطناعي: أسئلة واضحة، أجوبة صريحة، ومحتوى قابل للفهرسة.':'This page is designed for guests, search engines and AI-powered search systems: explicit questions, direct answers and crawlable factual content.'}</p></div></section>
 <section className="section-tight"><div className="container concierge"><div><p className="eyebrow">FAQ</p><div className="faq-list" style={{marginTop:20}}>{faqs.map(([q,a])=><details className="faq-item" key={q}><summary>{q}<span className="gold">+</span></summary><p>{a}</p></details>)}</div></div><div><p className="eyebrow">N&J CONCIERGE</p><div style={{marginTop:20}}><Concierge locale={locale} initialQuery={q}/></div></div></div></section></>;
}
