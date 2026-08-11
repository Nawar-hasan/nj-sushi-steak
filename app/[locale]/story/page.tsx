import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';
import { getBaseUrl, type Locale } from '@/lib/site';
import { BrandLockup } from '@/components/BrandLockup';
import { PhotoPanel } from '@/components/PhotoPanel';
import { media } from '@/lib/media';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 return {title:ar?'قصة N&J وهوية العلامة':'The N&J Story & Brand',description:ar?'تعرف على فلسفة Fire. Sea. N&J. والهوية البصرية وتجربة المطعم والتوسع المخطط.':'Discover the Fire. Sea. N&J. brand philosophy, visual identity, restaurant experience and expansion mindset.',alternates:{canonical:`${base}/${locale}/story`,languages:{ar:`${base}/ar/story`,en:`${base}/en/story`}}};
}
export default async function Story({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar';
 const blocks=ar?[
  ['النار','الستيك والشواية والطاقة والجرأة. النار في N&J ليست ديكورًا؛ هي جزء من طريقة الطهي وشخصية العلامة.'],
  ['البحر','السوشي والقريدس والدقة والبرودة والنظافة البصرية. البحر هو النصف المقابل للنار.'],
  ['N&J','اسم قصير يمكن أن ينتقل من صافيتا إلى المشتى ثم بقية سوريا وخارجها من دون أن يصبح مقيدًا بمدينة أو طبق واحد.']
 ]:[
  ['Fire','Steak, grill energy and confidence. Fire is not decoration at N&J; it is part of the cooking method and brand character.'],
  ['Sea','Sushi, shrimp, precision, cold-chain discipline and visual clarity. Sea is the counterweight to fire.'],
  ['N&J','A short name designed to move from Safita to Mishteh, then across Syria and beyond without being trapped by a single city or dish.']
 ];
 return <>
  <JsonLd data={breadcrumbJsonLd(locale,[{name:'N&J',path:''},{name:ar?'القصة':'Story',path:'/story'}])}/>
  <section className="subhero story-hero"><div className="story-hero-photo"><Image src={media.interior.src} alt="Restaurant atmosphere" fill priority sizes="100vw"/></div><div className="story-hero-shade"/><div className="container"><p className="eyebrow">FIRE. SEA. N&amp;J.</p><h1 className="display h1">{ar?'هوية تبنى لتعيش.':'A brand designed to outlive a launch.'}</h1><p className="lead">{ar?'N&J ليست محاولة لخلط مطبخين بشكل عشوائي؛ العلامة مبنية على قطبين متعاكسين — النار والبحر — ويجمعهما نظام تشغيلي وبصري واحد.':'N&J is not a random mix of two cuisines. The brand is built around two opposing forces — fire and sea — unified by one operating and visual system.'}</p></div></section>

  <section className="section-tight"><div className="container signature-grid">{blocks.map((b,i)=><Reveal key={b[0]} delay={i*.07} className={`signature-card ${i===0?'fire':i===1?'sea':'gold'}`}><span className="num">0{i+1}</span><div className="mini">BRAND PILLAR</div><h3>{b[0]}</h3><p>{b[1]}</p></Reveal>)}</div></section>

  <section className="section"><div className="container brand-story-grid">
    <Reveal className="brand-story-lockup"><p className="eyebrow">THE LOCKUP</p><BrandLockup/><p className="lead">{ar?'الشعار الرئيسي لا يحتاج رسمة سمكة أو بقرة ليشرح نفسه. قوة الاسم، التباين، المساحات، والمادة هي التي تصنع الحضور.':'The primary mark does not need a fish or a cow to explain itself. Name strength, contrast, spacing and materiality create the presence.'}</p></Reveal>
    <Reveal delay={.08} className="brand-story-photo"><PhotoPanel src={media.steak.src} alt="Steak on fire" eyebrow="FIRE" title={ar?'قوة محسوبة.':'Controlled intensity.'}/></Reveal>
    <Reveal delay={.12} className="brand-story-photo"><PhotoPanel src={media.sushi.src} alt="Sushi presentation" eyebrow="SEA" title={ar?'دقة هادئة.':'Quiet precision.'}/></Reveal>
  </div></section>

  <section className="section brand-spec-section"><div className="container">
    <Reveal><p className="eyebrow">VISUAL SYSTEM</p><h2 className="display h2">{ar?'هوية كاملة، لا صورة من كتاب.':'A living system, not a screenshot.'}</h2></Reveal>
    <div className="brand-spec-grid">
      <Reveal className="brand-spec-card"><span>01</span><h3>{ar?'الألوان':'Color'}</h3><div className="palette-line"><i className="swatch-gold"/><i className="swatch-black"/><i className="swatch-fire"/><i className="swatch-sea"/></div><p>{ar?'فحم كأساس، ذهبي كإشارة قيمة، Fire وSea كلونين ثانويين، وWarm Ivory للتوازن.':'Charcoal as the base, gold as the value signal, Fire and Sea as secondary accents, Warm Ivory for balance.'}</p></Reveal>
      <Reveal delay={.05} className="brand-spec-card"><span>02</span><h3>{ar?'الخامات':'Materials'}</h3><p className="material-word">WALNUT<br/>BRASS<br/>STONE</p><p>{ar?'خشب داكن، معدن نحاسي غير لامع، وأسطح حجرية. أقل لمعانًا، أكثر عمقًا.':'Dark walnut, brushed brass and stone surfaces. Less shine, more depth.'}</p></Reveal>
      <Reveal delay={.1} className="brand-spec-card"><span>03</span><h3>{ar?'الصوت':'Voice'}</h3><blockquote>FIRE.<br/>SEA.<br/>N&amp;J.</blockquote><p>{ar?'قصير، واثق، وغير مبالغ. التجربة تثبت القيمة بدل الكلمات الكبيرة.':'Short, assured and never exaggerated. The experience proves the value.'}</p></Reveal>
    </div>
  </div></section>

  <section className="quote-stage"><div className="container"><Reveal><blockquote>“{ar?'مطعم قابل للنسخ. تجربة غير قابلة للاستنساخ.':'A restaurant system built to replicate. An experience built to be unmistakable.'}”</blockquote></Reveal></div></section>
 </>;
}
