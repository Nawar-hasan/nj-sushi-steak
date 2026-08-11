'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export function EditorialBand({src,alt,label}:{src:string;alt:string;label:string}){
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,1],[-80,80]);
 return <div ref={ref} className="editorial-band">
   <motion.div className="editorial-band-media" style={{y}}>
     <Image src={src} alt={alt} fill sizes="100vw"/>
   </motion.div>
   <div className="editorial-band-overlay"/>
   <div className="editorial-band-label">{label}</div>
 </div>;
}
