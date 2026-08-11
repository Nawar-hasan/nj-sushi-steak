'use client';
import { useMemo, useState } from 'react';
import { menu, categoryNames, type MenuCategory } from '@/lib/menu';
import type { Locale } from '@/lib/site';
import { Flame, UtensilsCrossed } from 'lucide-react';
import { media } from '@/lib/media';

const cats:MenuCategory[]=['sushi','steak','shrimp','starters','sides','desserts','coffee','drinks'];
const visual:Partial<Record<MenuCategory,string>>={
 sushi:media.sushi.src,
 steak:media.steak.src,
 shrimp:media.shrimpPlate.src,
 starters:media.sushi.src,
 sides:media.steak.src,
 desserts:media.coffeeDark.src,
 coffee:media.coffee.src,
 drinks:media.coffeeDark.src
};

export function MenuExplorer({locale}:{locale:Locale}){
 const [active,setActive]=useState<MenuCategory>('sushi');
 const items=useMemo(()=>menu.filter(i=>i.category===active),[active]);
 const ar=locale==='ar';
 return <>
  <div className="menu-toolbar" role="tablist" aria-label={ar?'فئات القائمة':'Menu categories'}>{cats.map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)} role="tab" aria-selected={active===c}>{categoryNames[c][locale]}</button>)}</div>
  <div className="menu-feature" style={{backgroundImage:`linear-gradient(90deg,rgba(8,8,9,.92),rgba(8,8,9,.34)), url("${visual[active]}")`}}>
    <div><p className="eyebrow">N&amp;J • {categoryNames[active].en.toUpperCase()}</p><h2>{categoryNames[active][locale]}</h2><p>{ar?'كل صنف هنا يدخل لأنه لذيذ، قابل للتكرار، متوفر، مربح وينتمي لهوية N&J.':'Every item earns its place by being delicious, repeatable, available, profitable and unmistakably N&J.'}</p></div>
    <span className="menu-feature-index">0{cats.indexOf(active)+1}</span>
  </div>
  <div className="menu-grid">{items.map(item=><article className="menu-item" key={item.id}>
   <div className="menu-item-top"><div><span className="eyebrow">{item.id.toUpperCase()}</span><h3 style={{marginTop:10}}>{item.name[locale]}</h3></div>{item.price&&<div className="menu-price">${item.price.toFixed(2)}</div>}</div>
   <p>{item.description[locale]}</p>
   <div className="menu-flags">{item.signature&&<span className="menu-flag signature"><Flame size={11} style={{verticalAlign:'middle',marginInlineEnd:4}}/>{ar?'توقيع N&J':'N&J Signature'}</span>}{item.weight&&<span className="menu-flag"><UtensilsCrossed size={11} style={{verticalAlign:'middle',marginInlineEnd:4}}/>{item.weight}</span>}{item.cooked&&<span className="menu-flag">{ar?'مطبوخ':'Cooked'}</span>}{item.allergens?.slice(0,3).map(a=><span className="menu-flag" key={a}>{a}</span>)}</div>
  </article>)}</div>
 </>;
}
