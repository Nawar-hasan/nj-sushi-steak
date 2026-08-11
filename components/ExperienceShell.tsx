'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ExperienceShell() {
  const [loaded, setLoaded] = useState(false);
  const [pointer, setPointer] = useState({x:-500,y:-500});
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness:120, damping:26, mass:.3 });

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1050);
    const move = (e: PointerEvent) => setPointer({x:e.clientX,y:e.clientY});
    window.addEventListener('pointermove', move, {passive:true});
    return () => { clearTimeout(t); window.removeEventListener('pointermove', move); };
  }, []);

  return <>
    <motion.div className="scroll-progress" style={{scaleX}} />
    <div className="cursor-aura" style={{left:pointer.x,top:pointer.y}} aria-hidden="true" />
    <div className={`loader ${loaded ? 'done' : ''}`} aria-hidden={loaded}>
      <div>
        <div className="loader-mark">N&J</div>
        <div className="loader-line" />
      </div>
    </div>
    <div className="noise" aria-hidden="true" />
    <div className="grid-lines" aria-hidden="true" />
  </>;
}
