import Link from 'next/link';
import type { Locale } from '@/lib/site';
import { copy, site, contact } from '@/lib/site';

export function Footer({locale}:{locale:Locale}) {
 const t=copy[locale];
 return <footer className="footer"><div className="container">
  <div className="footer-grid">
   <div><div className="footer-logo">N&J</div><p className="eyebrow" style={{marginTop:15}}>SUSHI & STEAK</p><p className="muted" style={{maxWidth:470,lineHeight:1.8}}>{t.footer.line}<br/>{site.city} — {site.area}</p></div>
   <div className="footer-links"><b>{locale==='ar'?'استكشف':'Explore'}</b><Link href={`/${locale}/menu`}>{t.nav.menu}</Link><Link href={`/${locale}/coffee`}>{t.nav.coffee}</Link><Link href={`/${locale}/story`}>{t.nav.story}</Link><Link href={`/${locale}/journal`}>{t.nav.journal}</Link></div>
   <div className="footer-links"><b>{locale==='ar'?'تواصل':'Connect'}</b><Link href={`/${locale}/visit`}>{t.nav.visit}</Link>{contact.instagram&&<a href={contact.instagram}>Instagram</a>}{contact.facebook&&<a href={contact.facebook}>Facebook</a>}{contact.tiktok&&<a href={contact.tiktok}>TikTok</a>}<Link href={`/${locale}/story`}>{locale==='ar'?'هوية العلامة':'Brand identity'}</Link></div>
  </div>
  <div className="footer-bottom"><small>{t.footer.rights}</small><small>{site.tagline} • {site.openingDate}</small></div>
 </div></footer>;
}
