import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Flame, Waves, Coffee, UsersRound } from 'lucide-react';
import { Hero3D } from '@/components/Hero3D';
import { MagneticLink } from '@/components/MagneticLink';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { JsonLd } from '@/components/JsonLd';
import { copy, getBaseUrl, site, type Locale } from '@/lib/site';
import { restaurantJsonLd } from '@/lib/seo';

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
  <section className="hero">
   <Hero3D/><div className="hero-vignette"/>
   <div className="container hero-content">
    <div className="hero-copy">
     <Reveal><p className="eyebrow">{t.hero.eyebrow}</p></Reveal>
     <Reveal delay={.06}><h1 className="display h1">{t.hero.title}</h1></Reveal>
     <Reveal delay={.12}><p className="lead hero-sub">{t.hero.subtitle}</p></Reveal>
     <Reveal delay={.18}><div className="hero-actions"><MagneticLink href={`/${locale}/menu`}>{t.hero.primary}<ArrowUpRight size={17}/></MagneticLink><MagneticLink href={`/${locale}/visit`} className="btn btn-dark">{t.hero.secondary}<ArrowDownRight size={17}/></MagneticLink></div></Reveal>
    </div>
    <Reveal delay={.2} className="hero-card">
      <div className="logo-word">N&J</div><div className="eyebrow" style={{marginTop:10}}>SUSHI & STEAK</div><hr/>
      <div className="hero-meta">
       <div><span>{ar?'المفهوم':'Concept'}</span><span>{site.concept}</span></div>
       <div><span>{ar?'المقاعد':'Seats'}</span><span>≈ {site.seating.totalApprox}</span></div>
       <div><span>{ar?'الشتاء':'Winter'}</span><span>{site.restaurantHours.winter}</span></div>
       <div><span>{ar?'الصيف':'Summer'}</span><span>{site.restaurantHours.summer}</span></div>
      </div>
      <p className="eyebrow" style={{marginTop:24,color:'#d4af37'}}>{t.hero.opening}</p>
    </Reveal>
   </div>
   <div className="scroll-note">SCROLL • FIRE • SEA • N&J</div>
  </section>

  <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0,1].flatMap(x=>['SUSHI','STEAK','SIGNATURE SHRIMP','N&J COFFEE','SAFITA','FIRE. SEA. N&J.']).map((v,i)=><span key={`${v}${i}`}><b>✦</b> {v}</span>)}</div></div>

  <section className="section"><div className="container split">
   <Reveal className="sticky-title"><p className="eyebrow">01 • N&J</p><h2 className="display h2">{t.sections.oneTable}</h2></Reveal>
   <Reveal delay={.08}><p className="lead">{t.sections.oneTableBody}</p><div className="pill-row"><span className="pill"><Flame size={13}/> Sushi + Fire</span><span className="pill"><Waves size={13}/> Sea + Shrimp</span><span className="pill"><Coffee size={13}/> N&J Coffee</span><span className="pill"><UsersRound size={13}/> Upper Dining</span></div></Reveal>
  </div></section>

  <section className="section-tight"><div className="container"><Reveal><p className="eyebrow">02 • SIGNATURES</p><h2 className="display h2">{t.sections.signatures}</h2></Reveal>
   <div className="signature-grid">
    <TiltCard className="signature-card sea"><span className="num">01</span><div className="mini">PRECISION • SEA</div><h3>N&J Signature Roll</h3><p>{ar?'قريدس تمبورا، أفوكادو، كريم تشيز، سلمون وصوص N&J. رول مصمم ليكون واضحًا من أول نظرة.':'Tempura shrimp, avocado, cream cheese, salmon and N&J sauce — designed to read as a signature at first glance.'}</p></TiltCard>
    <TiltCard className="signature-card gold"><span className="num">02</span><div className="mini">FIRE • BEEF</div><h3>N&J Ribeye</h3><p>{ar?'300 غرام تقريبًا من Ribeye محلي ممتاز، يُشوى على النار ويُقدّم مع Side وصوص.':'About 300g of premium local ribeye, grilled over fire and served with one side and one sauce.'}</p></TiltCard>
    <TiltCard className="signature-card fire"><span className="num">03</span><div className="mini">FIRE • SEA</div><h3>N&J Fire Shrimp</h3><p>{ar?'القريدس التوقيعي: زبدة بالثوم، ليمون، أعشاب وصوص Fire بنكهة أولًا وحرارة ثانيًا.':'The signature shrimp main: garlic butter, lemon, herbs and a Fire sauce built around flavor first, heat second.'}</p></TiltCard>
   </div>
  </div></section>

  <section className="section"><div className="container visual-strip">
   <Reveal className="media-card"><Image src="/photos/site-04.jpg" alt={ar?'الموقع الداخلي قبل تجهيز N&J':'N&J interior before fit-out'} fill sizes="(max-width:980px) 100vw, 65vw"/><div className="media-copy"><p className="eyebrow">03 • SPACE</p><h3>{t.sections.space}</h3><p>{t.sections.spaceBody}</p></div></Reveal>
   <Reveal delay={.09} className="media-card"><Image src="/brand/NJ_uniform_design.png" alt={ar?'تصميم زي N&J':'N&J uniform design'} fill sizes="(max-width:980px) 100vw, 35vw"/><div className="media-copy"><p className="eyebrow">BRAND SYSTEM</p><h3>{ar?'كل شيء له نظام.':'Everything has a system.'}</h3></div></Reveal>
  </div>
  <div className="container stat-grid">
    <div className="stat"><b>8</b><span>{ar?'طاولات أساسية: 4 أرضي + 4 Upper Dining':'Core tables: 4 ground + 4 Upper Dining'}</span></div>
    <div className="stat"><b>5</b><span>{ar?'مقاعد Counter Dining تقريبًا':'Approx. Counter Dining seats'}</span></div>
    <div className="stat"><b>01.10</b><span>{ar?'موعد الافتتاح الرسمي 2026':'Grand opening target in 2026'}</span></div>
    <div className="stat"><b>4×</b><span>{ar?'سوشي • ستيك • قريدس • قهوة':'Sushi • Steak • Shrimp • Coffee'}</span></div>
  </div></section>

  <section className="quote-stage"><div className="container"><Reveal><blockquote>“{t.sections.manifesto}”</blockquote><p className="eyebrow" style={{marginTop:32}}>FIRE. SEA. N&J.</p></Reveal></div></section>

  <section className="section"><div className="container split">
   <Reveal><p className="eyebrow">04 • OPENING</p><h2 className="display h2">{t.sections.launch}</h2><p className="lead">{t.sections.launchBody}</p></Reveal>
   <Reveal delay={.08} className="card"><Image src="/brand/NJ_book_cover.png" width={900} height={1275} alt="N&J brand book cover" style={{borderRadius:20,display:'block'}}/><div className="hero-actions"><MagneticLink href={`/${locale}/visit`}>{t.nav.visit}<ArrowUpRight size={17}/></MagneticLink><MagneticLink href={`/${locale}/story`} className="btn btn-dark">{ar?'الهوية البصرية':'Brand identity'}</MagneticLink></div></Reveal>
  </div></section>
 </>;
}
