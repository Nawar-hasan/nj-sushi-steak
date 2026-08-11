export function BrandLockup({compact=false}:{compact?:boolean}){
 return <div className={`brand-lockup ${compact?'compact':''}`} aria-label="N&J Sushi & Steak — Fire. Sea. N&J.">
   <div className="brand-lockup-mark">N<span>&amp;</span>J</div>
   {!compact&&<>
     <div className="brand-lockup-name">SUSHI &amp; STEAK</div>
     <div className="brand-lockup-rule"><i/></div>
     <div className="brand-lockup-tag">FIRE. SEA. N&amp;J.</div>
   </>}
 </div>;
}
