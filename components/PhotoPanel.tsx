import Image from 'next/image';
import type { ReactNode } from 'react';

type Props = {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: ReactNode;
  body?: ReactNode;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function PhotoPanel({src,alt,eyebrow,title,body,className='',priority=false,sizes='(max-width: 980px) 100vw, 50vw'}:Props){
  return <article className={`photo-panel ${className}`.trim()}>
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo-panel-image"/>
    <div className="photo-panel-shade"/>
    <div className="photo-panel-light"/>
    {(eyebrow||title||body)&&<div className="photo-panel-copy">
      {eyebrow&&<p className="eyebrow">{eyebrow}</p>}
      {title&&<h3>{title}</h3>}
      {body&&<p>{body}</p>}
    </div>}
  </article>;
}
