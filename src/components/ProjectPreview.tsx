'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolioData';
import ProjectVisual from './ProjectVisual';

export default function ProjectPreview({project}:{project:ProjectItem}) {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    <button className="work-image w-full" aria-label="Enlarge project image" onClick={()=>ref.current?.showModal()}>
      <ProjectVisual project={project} className="rounded-xl shadow-lg"/>
      <span className="work-arrow"><Maximize2 size={18}/></span>
    </button>
    <dialog ref={ref} aria-label={project.title} className="m-auto rounded-xl backdrop:bg-black/80 w-[min(94vw,1140px)]">
      <div className="relative h-[78dvh]"><Image fill sizes="94vw" src={project.image} alt={project.title} className="object-contain"/></div>
      <button aria-label="Close image" className="absolute top-3 right-3 p-3 rounded-full bg-black text-white" onClick={()=>ref.current?.close()}><X/></button>
    </dialog>
  </>;
}
