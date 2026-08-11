'use client';
import { useState } from 'react';
import type { Locale } from '@/lib/site';
import { Send } from 'lucide-react';

type Msg={who:'user'|'bot';text:string};
type QA={keys:string[];answer:string};

const qa:Record<Locale,QA[]>={
 ar:[
  {keys:['وين','الموقع','صافيتا','عنوان'],answer:'N&J Sushi & Steak في صافيتا – الكورنيش الجنوبي.'},
  {keys:['ساعات','دوام','يفتح','يغلق'],answer:'المطعم الداخلي يعمل شتاءً من 12 ظهرًا حتى 12 ليلًا، وصيفًا من 12 ظهرًا حتى 2 صباحًا. N&J Coffee له تشغيل صباحي مستقل ويُعلن توقيته النهائي قبل الافتتاح.'},
  {keys:['حجز','احجز','طاولة'],answer:'الحجز بسيط عبر الهاتف أو واتساب أو إنستغرام. يوجد Upper Dining أكثر هدوءًا، وطاولتان منه يمكن إعطاؤهما أولوية للحجز.'},
  {keys:['سوشي','نيء','مطبوخ'],answer:'القائمة تحتوي خيارات مطبوخة مثل Crispy Shrimp وTempura Shrimp، وخيارات سلمون نيء لا تُقدّم إلا عند توفر توريد موثق وسلسلة تبريد مناسبة.'},
  {keys:['ستيك','ريب','ribeye','tenderloin','تندر'],answer:'إذا تحب نكهة لحم أقوى اختر Ribeye؛ إذا تفضل الطراوة فـTenderloin هو الاختيار الأقرب.'},
  {keys:['قريدس','جمبري','shrimp','fire'],answer:'طبق N&J Fire Shrimp هو التوقيع الرئيسي للقريدس: قريدس كبير، زبدة بالثوم، ليمون، أعشاب وصوص Fire خاص.'},
  {keys:['اراكيل','أركيلة','شيشة'],answer:'الأركيلة ممنوعة بالكامل في N&J.'},
  {keys:['قهوة','coffee'],answer:'N&J Coffee جزء من نفس العلامة، مصمم للخدمة السريعة والسيارات والطاولات الثنائية الخارجية.'}
 ],
 en:[
  {keys:['where','location','address','safita'],answer:'N&J Sushi & Steak is on Safita’s South Corniche.'},
  {keys:['hours','open','close'],answer:'Indoor restaurant hours are 12:00–00:00 in winter and 12:00–02:00 in summer. N&J Coffee has an independent morning operation, with the final schedule announced before opening.'},
  {keys:['reserve','reservation','table'],answer:'Reservations are intentionally simple through phone, WhatsApp or Instagram. Upper Dining is quieter, with two tables prioritized for reservations.'},
  {keys:['sushi','raw','cooked'],answer:'The menu includes cooked rolls such as Crispy Shrimp and Tempura Shrimp. Raw salmon items are served only when documented supply and cold-chain controls are available.'},
  {keys:['steak','ribeye','tenderloin'],answer:'Choose Ribeye for stronger beef flavor and Tenderloin when tenderness is your priority.'},
  {keys:['shrimp','fire'],answer:'N&J Fire Shrimp is the signature shrimp main: large shrimp, garlic butter, lemon, herbs and the proprietary Fire sauce.'},
  {keys:['hookah','shisha'],answer:'Shisha/hookah is not offered at N&J.'},
  {keys:['coffee'],answer:'N&J Coffee is part of the same brand, designed for fast car-side service and small outdoor tables.'}
 ]
};

export function Concierge({locale,initialQuery=''}:{locale:Locale;initialQuery?:string}){
 const ar=locale==='ar';
 const [q,setQ]=useState(initialQuery);
 const [messages,setMessages]=useState<Msg[]>([{who:'bot',text:ar?'أنا N&J Concierge. اسألني عن القائمة، الحجز، الموقع، السوشي، الستيك، القريدس أو القهوة.':'I’m the N&J Concierge. Ask about the menu, reservations, location, sushi, steak, shrimp or coffee.'}]);
 const answer=(text:string)=>{
  const norm=text.toLowerCase(); let best=''; let score=0;
  for(const item of qa[locale]){
   const s=item.keys.reduce((n,k)=>n+(norm.includes(k.toLowerCase())?1:0),0);
   if(s>score){score=s;best=item.answer;}
  }
  return best || (ar?'لم أجد إجابة دقيقة بعد. جرّب سؤالًا عن الموقع، ساعات العمل، الحجز، المنيو، الستيك، السوشي أو N&J Coffee.':'I do not have a precise answer yet. Try asking about location, hours, reservations, menu, steak, sushi or N&J Coffee.');
 };
 const send=()=>{if(!q.trim())return;const text=q.trim();setMessages(m=>[...m,{who:'user',text},{who:'bot',text:answer(text)}]);setQ('')};
 return <div className="card chatbox">
  <div className="chatlog" aria-live="polite">{messages.map((m,i)=><div className={`bubble ${m.who}`} key={i}>{m.text}</div>)}</div>
  <div className="chatinput"><input className="input" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')send()}} placeholder={ar?'مثال: ما الفرق بين Ribeye وTenderloin؟':'Example: What is N&J Fire Shrimp?'}/><button className="icon-pill" onClick={send} aria-label={ar?'إرسال':'Send'}><Send size={17}/></button></div>
 </div>;
}
