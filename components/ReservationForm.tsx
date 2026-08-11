'use client';
import { useMemo, useState } from 'react';
import type { Locale } from '@/lib/site';
import { contact } from '@/lib/site';
import { ArrowUpRight } from 'lucide-react';

export function ReservationForm({locale}:{locale:Locale}){
 const ar=locale==='ar';
 const [form,setForm]=useState({name:'',date:'',time:'',guests:'2',area:'any',notes:''});
 const update=(k:string,v:string)=>setForm(p=>({...p,[k]:v}));
 const message=useMemo(()=> ar?
 `مرحبًا N&J، أريد طلب حجز.\nالاسم: ${form.name}\nالتاريخ: ${form.date}\nالوقت: ${form.time}\nعدد الأشخاص: ${form.guests}\nالمكان: ${form.area}\nملاحظات: ${form.notes}`:
 `Hello N&J, I would like to request a reservation.\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}\nArea: ${form.area}\nNotes: ${form.notes}`,[form,ar]);
 const href=contact.whatsapp?`https://wa.me/${contact.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`:`mailto:${contact.email||''}?subject=N%26J Reservation&body=${encodeURIComponent(message)}`;
 return <form className="card" onSubmit={(e)=>{e.preventDefault(); if(contact.whatsapp||contact.email) window.open(href,'_blank'); else navigator.clipboard?.writeText(message);}}>
  <div className="form-grid">
   <div className="field"><label>{ar?'الاسم':'Name'}</label><input className="input" required value={form.name} onChange={e=>update('name',e.target.value)} placeholder={ar?'اسم الحجز':'Reservation name'}/></div>
   <div className="field"><label>{ar?'عدد الأشخاص':'Guests'}</label><select className="input" value={form.guests} onChange={e=>update('guests',e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n}>{n}</option>)}</select></div>
   <div className="field"><label>{ar?'التاريخ':'Date'}</label><input className="input" type="date" required value={form.date} onChange={e=>update('date',e.target.value)}/></div>
   <div className="field"><label>{ar?'الوقت':'Time'}</label><input className="input" type="time" required value={form.time} onChange={e=>update('time',e.target.value)}/></div>
   <div className="field full"><label>{ar?'تفضيل الجلوس':'Seating preference'}</label><select className="input" value={form.area} onChange={e=>update('area',e.target.value)}><option value="any">{ar?'أي مكان مناسب':'Any available area'}</option><option value="upper">Upper Dining</option><option value="ground">{ar?'الطابق الأرضي':'Ground Floor'}</option><option value="counter">Counter Dining</option></select></div>
   <div className="field full"><label>{ar?'ملاحظات / مناسبة':'Notes / occasion'}</label><textarea className="input" rows={4} value={form.notes} onChange={e=>update('notes',e.target.value)} /></div>
  </div>
  <button className="btn btn-primary" style={{marginTop:16,width:'100%'}} type="submit">{contact.whatsapp?(ar?'إرسال الطلب عبر واتساب':'Send request on WhatsApp'):(contact.email?(ar?'إرسال طلب الحجز':'Send reservation request'):(ar?'نسخ طلب الحجز':'Copy reservation request'))}<ArrowUpRight size={17}/></button>
  {!contact.whatsapp&&!contact.email&&<p className="muted" style={{fontSize:'.78rem',lineHeight:1.6}}>{ar?'رقم واتساب لم يُضف بعد إلى إعدادات الموقع؛ الزر ينسخ الطلب لتستخدمه مباشرة.':'WhatsApp/email is not configured yet; the button copies the reservation request for immediate use.'}</p>}
 </form>;
}
