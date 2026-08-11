'use client';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';

export function TiltCard({children,className=''}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null); const mx=useMotionValue(.5), my=useMotionValue(.5);
 const rx=useSpring(useTransform(my,[0,1],[6,-6]),{stiffness:160,damping:20});
 const ry=useSpring(useTransform(mx,[0,1],[-7,7]),{stiffness:160,damping:20});
 return <motion.div ref={ref} className={className} style={{rotateX:rx,rotateY:ry,transformPerspective:900}} onMouseMove={(e)=>{const r=ref.current?.getBoundingClientRect(); if(!r)return;mx.set((e.clientX-r.left)/r.width);my.set((e.clientY-r.top)/r.height)}} onMouseLeave={()=>{mx.set(.5);my.set(.5)}}>{children}</motion.div>;
}
