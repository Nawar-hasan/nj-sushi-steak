'use client';
import { useMemo, useState } from 'react';
import { menu, categoryNames, type MenuCategory } from '@/lib/menu';
import type { Locale } from '@/lib/site';
import { Flame, UtensilsCrossed } from 'lucide-react';

const cats:MenuCategory[]=['sushi','steak','shrimp','starters','sides','desserts','coffee','drinks'];

export function MenuExplorer({locale}:{locale:Locale}){
 const [active,setActive]=useState<MenuCategory>('sushi');
 const items=useMemo(()=>menu.filter(i=>i.category===active),[active]);
 return <>
  <div className="menu-toolbar" role="tablist" aria-label={locale==='ar'?'فئات القائمة':'Menu categories'}>{cats.map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)} role="tab" aria-selected={active===c}>{categoryNames[c][locale]}</button>)}</div>
  <div className="menu-grid">{items.map(item=><article className="menu-item" key={item.id}>
   <div className="menu-item-top"><div><span className="eyebrow">{item.id.toUpperCase()}</span><h3 style={{marginTop:10}}>{item.name[locale]}</h3></div>{item.price&&<div className="menu-price">${item.price.toFixed(2)}</div>}</div>
   <p>{item.description[locale]}</p>
   <div className="menu-flags">{item.signature&&<span className="menu-flag signature"><Flame size={11} style={{verticalAlign:'middle',marginInlineEnd:4}}/>{locale==='ar'?'توقيع N&J':'N&J Signature'}</span>}{item.weight&&<span className="menu-flag"><UtensilsCrossed size={11} style={{verticalAlign:'middle',marginInlineEnd:4}}/>{item.weight}</span>}{item.cooked&&<span className="menu-flag">{locale==='ar'?'مطبوخ':'Cooked'}</span>}{item.allergens?.slice(0,3).map(a=><span className="menu-flag" key={a}>{a}</span>)}</div>
  </article>)}</div>
 </>;
}
