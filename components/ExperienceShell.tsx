'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ExperienceShell() {
  const [loaded, setLoaded] = useState(false);
  const [pointer, setPointer] = useState({x:-500,y:-500});
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness:120, damping:26, mass:.3 });

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    const move = (e: PointerEvent) => setPointer({x:e.clientX,y:e.clientY});
    window.addEventListener('pointermove', move, {passive:true});
    return () => { clearTimeout(t); window.removeEventListener('pointermove', move); };
  }, []);

  return <>
    <motion.div className="scroll-progress" style={{scaleX}} />
    <div className="cursor-aura" style={{left:pointer.x,top:pointer.y}} aria-hidden="true" />
    <div className={`loader ${loaded ? 'done' : ''}`} aria-hidden={loaded}>
      <div className="loader-inner">
        <div className="loader-kicker">FIRE • SEA • PRECISION</div>
        <div className="loader-mark">N&amp;J</div>
        <div className="loader-line" />
        <div className="loader-tag">SUSHI &amp; STEAK</div>
      </div>
    </div>
    <div className="noise" aria-hidden="true" />
    <div className="grid-lines" aria-hidden="true" />
    <div className="ambient-orb ambient-fire" aria-hidden="true" />
    <div className="ambient-orb ambient-sea" aria-hidden="true" />
    <div className="page-frame" aria-hidden="true" />
  </>;
}
