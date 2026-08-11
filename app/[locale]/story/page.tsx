import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'قصة N&J وهوية العلامة':'The N&J Story & Brand',description:ar?'تعرف على فلسفة Fire. Sea. N&J. والهوية البصرية وتجربة المطعم والتوسع المخطط.':'Discover the Fire. Sea. N&J. brand philosophy, visual identity, restaurant experience and expansion mindset.',alternates:{canonical:`${base}/${locale}/story`,languages:{ar:`${base}/ar/story`,en:`${base}/en/story`}}};
}
export default async function Story({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 const blocks=ar?[
  ['النار','الستيك والشواية والطاقة والجرأة. النار في N&J ليست ديكورًا؛ هي جزء من طريقة الطهي وشخصية العلامة.'],
  ['البحر','السوشي والقريدس والدقة والبرودة والنظافة البصرية. البحر هو النصف المقابل للنار.'],
  ['N&J','اسم قصير يمكن أن ينتقل من صافيتا إلى المشتى ثم باقي سوريا وخارجها من دون أن يصبح مقيدًا بمدينة أو طبق واحد.']
 ]:[
  ['Fire','Steak, grill energy and confidence. Fire is not decoration at N&J; it is part of the cooking method and brand character.'],
  ['Sea','Sushi, shrimp, precision, cold-chain discipline and visual clarity. Sea is the counterweight to fire.'],
  ['N&J','A short name designed to move from Safita to Mishteh, then across Syria and beyond without being trapped by a single city or dish.']
 ];
 return <><JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'القصة':'Story',path:'/story'}])}/><section className="subhero"><div className="container"><p className="eyebrow">FIRE. SEA. N&J.</p><h1 className="display h1">{ar?'هوية تبنى لتعيش.':'A brand designed to outlive a launch.'}</h1><p className="lead">{ar?'N&J ليست محاولة لخلط مطبخين بشكل عشوائي؛ العلامة مبنية على قطبين متعاكسين — النار والبحر — ويجمعهما نظام تشغيلي وبصري واحد.':'N&J is not a random mix of two cuisines. The brand is built around two opposing forces — fire and sea — unified by one operating and visual system.'}</p></div></section>
 <section className="section-tight"><div className="container signature-grid">{blocks.map((b,i)=><Reveal key={b[0]} delay={i*.07} className={`signature-card ${i===0?'fire':i===1?'sea':'gold'}`}><span className="num">0{i+1}</span><div className="mini">BRAND PILLAR</div><h3>{b[0]}</h3><p>{b[1]}</p></Reveal>)}</div></section>
 <section className="section"><div className="container visual-strip"><Reveal className="media-card"><Image src="/brand/NJ_brand_identity_board.png" alt="N&J brand identity" fill sizes="65vw"/><div className="media-copy"><p className="eyebrow">VISUAL IDENTITY</p><h3>{ar?'فحم. ذهب. نار. بحر.':'Charcoal. Gold. Fire. Sea.'}</h3></div></Reveal><Reveal delay={.08} className="media-card"><Image src="/brand/NJ_logo_usage.png" alt="N&J logo usage" fill sizes="35vw"/><div className="media-copy"><p className="eyebrow">LOGO SYSTEM</p><h3>N&J</h3></div></Reveal></div></section>
 <section className="quote-stage"><div className="container"><Reveal><blockquote>“{ar?'مطعم قابل للنسخ. تجربة غير قابلة للاستنساخ.':'A restaurant system built to replicate. An experience built to be unmistakable.'}”</blockquote></Reveal></div></section></>;
}
