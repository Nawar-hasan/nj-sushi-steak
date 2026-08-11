'use client';
import Link from 'next/link';
import { Menu, X, CalendarDays } from 'lucide-react';
import { useState } from 'react';
import type { Locale } from '@/lib/site';
import { copy } from '@/lib/site';
import { BrandLockup } from './BrandLockup';

export function Nav({locale}:{locale:Locale}) {
  const t=copy[locale]; const other=locale==='ar'?'en':'ar';
  const [open,setOpen]=useState(false);
  const links=[['',t.nav.home],['menu',t.nav.menu],['coffee',t.nav.coffee],['story',t.nav.story],['visit',t.nav.visit],['ask',t.nav.ask],['journal',t.nav.journal]];
  return <div className="nav-wrap">
    <nav className="nav" aria-label={locale==='ar'?'التنقل الرئيسي':'Primary navigation'}>
      <Link href={`/${locale}`} className="brand" aria-label="N&J Sushi & Steak home">
        <BrandLockup compact/>
        <span className="brand-copy"><b>SUSHI &amp; STEAK</b><span>FIRE. SEA. N&amp;J.</span></span>
      </Link>
      <div className="nav-links">{links.map(([slug,label])=><Link key={slug} href={`/${locale}${slug?`/${slug}`:''}`}>{label}</Link>)}</div>
      <div className="nav-actions">
        <Link className="icon-pill reserve-pill" href={`/${locale}/visit`} aria-label={t.nav.visit}><CalendarDays size={16}/><span>{locale==='ar'?'احجز':'Reserve'}</span></Link>
        <Link className="lang-pill" href={`/${other}`}>{other.toUpperCase()}</Link>
        <button className="icon-pill menu-toggle" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?<X size={18}/>:<Menu size={18}/>}</button>
      </div>
    </nav>
    {open && <div className="mobile-menu">
      {links.map(([slug,label])=><Link onClick={()=>setOpen(false)} key={slug} href={`/${locale}${slug?`/${slug}`:''}`}>{label}</Link>)}
    </div>}
  </div>;
}
