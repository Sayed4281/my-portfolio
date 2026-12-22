'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '@/data/portfolioData';
import FeaturedProjectsShowcase from './FeaturedProjectsShowcase';

export default function ProjectsClientView({ projects }: { projects: ProjectItem[] }) {
  const [category, select] = useState('All');
  const list = category === 'All' ? projects : projects.filter(p => p.category === category);
  return (
    <section className="shell pb-20">
      <div className="flex flex-wrap gap-1.5 mb-8" role="group" aria-label="Filter projects">
        {['All', 'Enterprise Systems', 'Web Applications'].map(item => (
          <button key={item} onClick={() => select(item)} aria-pressed={item === category}
            className="relative px-3 sm:px-5 py-3 text-sm font-medium rounded-full border border-stone-300 aria-pressed:text-white">
            {category === item && <motion.span layoutId="work-filter" className="absolute inset-0 bg-stone-950 rounded-full" transition={{duration:0.22}}/>}
            <span className="relative">{item === 'Enterprise Systems' ? 'Enterprise' : item === 'Web Applications' ? 'Web apps' : item}</span>
          </button>
        ))}
        <span role="status" className="sr-only">{list.length} projects shown</span>
      </div>
      <div key={category} className="page-enter"><FeaturedProjectsShowcase projects={list}/></div>
    </section>
  );
}
