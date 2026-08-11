'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';

export function MagneticLink({href, children, className='btn btn-primary'}:{href:string;children:ReactNode;className?:string}) {
  const ref=useRef<HTMLAnchorElement>(null);
  const x=useMotionValue(0), y=useMotionValue(0);
  const sx=useSpring(x,{stiffness:280,damping:20}), sy=useSpring(y,{stiffness:280,damping:20});
  return <motion.div style={{x:sx,y:sy}} onMouseMove={(e)=>{const r=ref.current?.getBoundingClientRect();if(!r)return;x.set((e.clientX-r.left-r.width/2)*.12);y.set((e.clientY-r.top-r.height/2)*.12)}} onMouseLeave={()=>{x.set(0);y.set(0)}}>
    <Link ref={ref} href={href} className={className}>{children}</Link>
  </motion.div>;
}
