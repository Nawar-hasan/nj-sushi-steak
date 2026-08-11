import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Flame, Waves, Coffee, UsersRound, Sparkles, MapPin } from 'lucide-react';
import { Hero3D } from '@/components/Hero3D';
import { MagneticLink } from '@/components/MagneticLink';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { JsonLd } from '@/components/JsonLd';
import { PhotoPanel } from '@/components/PhotoPanel';
import { BrandLockup } from '@/components/BrandLockup';
import { EditorialBand } from '@/components/EditorialBand';
import { copy, getBaseUrl, site, type Locale } from '@/lib/site';
import { restaurantJsonLd } from '@/lib/seo';
import { media } from '@/lib/media';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale:raw}=await params; const locale=raw as Locale; const ar=locale==='ar'; const base=getBaseUrl();
 const title=ar?'N&J Sushi & Steak | سوشي وستيك في صافيتا':'N&J Sushi & Steak | Safita';
 const description=ar?'N&J Sushi & Steak في صافيتا – الكورنيش الجنوبي. سوشي، ستيك، قريدس مميز وN&J Coffee ضمن تجربة Premium Casual.':'N&J Sushi & Steak on Safita’s South Corniche — sushi, steak, signature shrimp and N&J Coffee in a premium-casual experience.';
 return {title,description,alternates:{canonical:`${base}/${locale}`,languages:{ar:`${base}/ar`,en:`${base}/en`}},openGraph:{title,description,url:`${base}/${locale}`,siteName:site.name,locale:ar?'ar_SY':'en_US',type:'website',images:[{url:'/brand/NJ_book_cover.png',width:1800,height:2550,alt:site.name}]}};
}

export default async function Home({params}:{params:Promise<{locale:string}>}){
 const {locale:raw}=await params; const locale=raw as Locale; const t=copy[locale]; const ar=locale==='ar';
 return <>
  <JsonLd data={restaurantJsonLd(locale)}/>

  <section className="hero cinematic-hero">
   <div className="hero-editorial hero-editorial-fire"><Image src={media.steak.src} alt="Steak on live fire" fill priority sizes="38vw"/></div>
   <div className="hero-editorial hero-editorial-sea"><Image src={media.sushi.src} alt="Premium sushi presentation" fill priority sizes="38vw"/></div>
   <Hero3D/><div className="hero-vignette"/><div className="hero-axis" aria-hidden="true"/>
   <div className="container hero-content">
    <div className="hero-copy">
     <Reveal><p className="eyebrow">{t.hero.eyebrow}</p></Reveal>
     <Reveal delay={.04}><div className="hero-brand-stamp"><span>EST. 2026</span><i/><span>SAFITA</span></div></Reveal>
     <Reveal delay={.07}><h1 className="display h1">{t.hero.title}</h1></Reveal>
     <Reveal delay={.13}><p className="lead hero-sub">{t.hero.subtitle}</p></Reveal>
     <Reveal delay={.18}><div className="hero-actions"><MagneticLink href={`/${locale}/menu`}>{t.hero.primary}<ArrowUpRight size={17}/></MagneticLink><MagneticLink href={`/${locale}/visit`} className="btn btn-dark">{t.hero.secondary}<ArrowDownRight size={17}/></MagneticLink></div></Reveal>
    </div>
    <Reveal delay={.2} className="hero-card luxe-card">
      <BrandLockup/>
      <div className="hero-meta hero-meta-luxe">
       <div><span>{ar?'المفهوم':'Concept'}</span><strong>{site.concept}</strong></div>
       <div><span>{ar?'الموقع':'Location'}</span><strong>{ar?'صافيتا — الكورنيش الجنوبي':'Safita — South Corniche'}</strong></div>
       <div><span>{ar?'الافتتاح':'Opening'}</span><strong>01.10.2026</strong></div>
      </div>
      <div className="hero-seal"><Sparkles size={15}/><span>{ar?'تجربة مطعم وهوية قابلة للتوسع':'A restaurant experience built to scale'}</span></div>
    </Reveal>
   </div>
   <div className="scroll-note">SCROLL • FIRE • SEA • N&amp;J</div>
  </section>

  <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0,1].flatMap(()=>['SUSHI','STEAK','SIGNATURE SHRIMP','N&J COFFEE','SAFITA','FIRE. SEA. N&J.']).map((v,i)=><span key={`${v}${i}`}><b>✦</b> {v}</span>)}</div></div>

  <section className="section intro-section"><div className="container split intro-grid">
   <Reveal className="sticky-title"><p className="eyebrow">01 • THE CONCEPT</p><h2 className="display h2">{t.sections.oneTable}</h2></Reveal>
   <Reveal delay={.08}><p className="lead">{t.sections.oneTableBody}</p><div className="pill-row"><span className="pill"><Flame size={13}/> Fire-led steak</span><span className="pill"><Waves size={13}/> Sushi &amp; sea</span><span className="pill"><Coffee size={13}/> N&amp;J Coffee</span><span className="pill"><UsersRound size={13}/> Upper Dining</span></div>
   <div className="concept-note"><span>01</span><p>{ar?'الفخامة هنا ليست زخرفة. هي وضوح، مسافات مريحة، خدمة ثابتة، مواد جيدة، وصورة بصرية يمكن التعرف عليها فورًا.':'Luxury here is not decoration. It is clarity, breathing room, consistent service, better materials and a visual language people recognize instantly.'}</p></div></Reveal>
  </div></section>

  <section className="section-tight signatures-section"><div className="container"><Reveal><p className="eyebrow">02 • SIGNATURES</p><h2 className="display h2">{t.sections.signatures}</h2><p className="section-deck">{ar?'ثلاثة أبطال للعلامة، كل واحد يمثل ضلعًا مختلفًا من التجربة.':'Three brand heroes, each carrying a different side of the experience.'}</p></Reveal>
   <div className="signature-grid photo-signatures">
    <TiltCard className="signature-card photo-card sea"><Image src={media.sushi.src} alt="Sushi" fill sizes="(max-width:980px) 100vw, 33vw"/><span className="num">01</span><div className="signature-content"><div className="mini">PRECISION • SEA</div><h3>N&amp;J Signature Roll</h3><p>{ar?'سوشي دقيق بنكهة واضحة وتقديم نظيف؛ الرول الذي يعرّف جانب البحر في N&J.':'Precise sushi with a clear flavor profile and clean presentation — the sea side of N&J.'}</p></div></TiltCard>
    <TiltCard className="signature-card photo-card gold"><Image src={media.steak.src} alt="Steak on fire" fill sizes="(max-width:980px) 100vw, 33vw"/><span className="num">02</span><div className="signature-content"><div className="mini">FIRE • BEEF</div><h3>N&amp;J Ribeye</h3><p>{ar?'Ribeye محلي ممتاز، نار واضحة، قشرة جميلة، وقرار استواء مضبوط.':'Premium local ribeye, live-fire character, a deep crust and precise doneness.'}</p></div></TiltCard>
    <TiltCard className="signature-card photo-card fire"><Image src={media.shrimp.src} alt="Shrimp on a dark plate" fill sizes="(max-width:980px) 100vw, 33vw"/><span className="num">03</span><div className="signature-content"><div className="mini">FIRE • SEA</div><h3>N&amp;J Fire Shrimp</h3><p>{ar?'القريدس التوقيعي الذي يجمع النار والبحر في طبق واحد ويصنع لحظة تصوير حقيقية.':'The signature shrimp that fuses fire and sea into one plate — designed to create a genuine visual moment.'}</p></div></TiltCard>
   </div>
  </div></section>

  <EditorialBand src={media.interior.src} alt="Premium restaurant atmosphere" label={ar?'مزاج بصري — إضاءة دافئة • فحم • نحاس • خشب':'VISUAL MOOD — WARM LIGHT • CHARCOAL • BRASS • WOOD'}/>

  <section className="section experience-section"><div className="container experience-grid">
    <Reveal className="experience-copy"><p className="eyebrow">03 • THE EXPERIENCE</p><h2 className="display h2">{ar?'ليس مطعمًا فقط. مسرح صغير للتفاصيل.':'Not just a restaurant. A small theatre of detail.'}</h2><p className="lead">{ar?'من أول ثانية عند الباب، إلى صوت الشواية، حركة الشيف، إضاءة الطبق، وصول الفاتورة ثم القهوة؛ كل مرحلة يجب أن تشعر بأنها مقصودة.':'From the first second at the door, to the grill sound, chef movement, plate lighting, bill and final coffee — every stage should feel intentional.'}</p>
      <div className="experience-points"><div><b>37</b><span>{ar?'مقعد تقريبًا للحفاظ على الإحساس الخاص':'approx. seats to preserve intimacy'}</span></div><div><b>2</b><span>{ar?'طاولات Upper Dining أولوية للحجز':'Upper Dining tables with reservation priority'}</span></div><div><b>1</b><span>{ar?'Counter Dining للشخص المفرد':'Counter Dining experience for solo guests'}</span></div></div>
    </Reveal>
    <div className="experience-visuals">
      <Reveal><PhotoPanel src={media.interiorWarm.src} alt="Warm restaurant interior" eyebrow="INTERIOR MOOD" title={ar?'مساحة دافئة، لا صالة مظلمة.':'Warm, not dark.'} body={ar?'إضاءة طبقية، خشب داكن، فحم ونحاس — والطبق يبقى واضحًا على الطاولة.':'Layered lighting, dark wood, charcoal and brass — while the plate stays visible.'}/></Reveal>
      <Reveal delay={.08}><PhotoPanel src={media.coffeeDark.src} alt="Coffee in a dark elegant setting" eyebrow="AFTER HOURS" title="N&J Coffee" className="small"/></Reveal>
    </div>
  </div></section>

  <section className="brand-world section-tight"><div className="container brand-world-grid">
    <Reveal className="brand-world-lockup"><BrandLockup/><p>{ar?'الشعار يبقى نظيفًا. اللون الذهبي يستخدم كإشارة قيمة، وليس كخلفية صاخبة.':'The lockup stays clean. Gold acts as a signal of value, never as a loud background.'}</p></Reveal>
    <Reveal delay={.06} className="brand-tokens"><div><i className="swatch swatch-gold"/><span>N&amp;J Gold</span><small>#D4AF37</small></div><div><i className="swatch swatch-black"/><span>Charcoal</span><small>#171719</small></div><div><i className="swatch swatch-fire"/><span>Fire</span><small>#8E2B24</small></div><div><i className="swatch swatch-sea"/><span>Sea</span><small>#174A52</small></div></Reveal>
  </div></section>

  <section className="section coffee-stage"><div className="container coffee-grid">
    <Reveal className="coffee-image"><Image src={media.coffee.src} alt="Specialty coffee" fill sizes="(max-width:980px) 100vw, 58vw"/><div className="coffee-image-shade"/><div className="coffee-number">04</div></Reveal>
    <Reveal delay={.08} className="coffee-copy"><p className="eyebrow">N&amp;J COFFEE</p><h2 className="display h2">{ar?'العلامة تبدأ قبل الظهر.':'The brand starts before lunch.'}</h2><p className="lead">{ar?'Coffee Corner مستقل تشغيليًا، لخدمة السيارات والطاولات الخارجية بسرعة وجودة ثابتة، من دون تشغيل المطعم الداخلي كاملًا.':'An operationally independent coffee layer for car-side service and outdoor tables — fast, consistent, and unmistakably N&J.'}</p><MagneticLink href={`/${locale}/coffee`}>{ar?'اكتشف N&J Coffee':'Explore N&J Coffee'}<ArrowUpRight size={17}/></MagneticLink></Reveal>
  </div></section>

  <section className="quote-stage"><div className="container"><Reveal><blockquote>“{t.sections.manifesto}”</blockquote><p className="eyebrow" style={{marginTop:32}}>FIRE. SEA. N&amp;J.</p></Reveal></div></section>

  <section className="section launch-stage"><div className="container launch-grid">
   <Reveal className="launch-copy"><p className="eyebrow">05 • GRAND OPENING</p><h2 className="display h2">{t.sections.launch}</h2><p className="lead">{t.sections.launchBody}</p><div className="launch-location"><MapPin size={18}/><span>{ar?'صافيتا — الكورنيش الجنوبي':'Safita — South Corniche'}</span></div><div className="hero-actions"><MagneticLink href={`/${locale}/visit`}>{t.nav.visit}<ArrowUpRight size={17}/></MagneticLink><MagneticLink href={`/${locale}/story`} className="btn btn-dark">{ar?'قصة وهوية N&J':'The N&J story'}</MagneticLink></div></Reveal>
   <Reveal delay={.08} className="launch-art"><Image src={media.shrimpPlate.src} fill alt="Shrimp dish" sizes="(max-width:980px) 100vw, 45vw"/><div className="launch-art-shade"/><div className="launch-date"><span>01</span><i>OCT</i><small>2026</small></div></Reveal>
  </div></section>
 </>;
}
