'use client';

import { motion } from 'framer-motion';
import type { ProjectItem } from '@/data/portfolioData';
import ProjectVisual from './ProjectVisual';

export default function FeaturedProjectsShowcase({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="work-grid">
      {projects.map((project, index) => (
        <motion.article layout="position"
          transition={{ layout: { duration: 0.36, ease: [0.2, 0.8, 0.2, 1] } }}
          viewport={{ once: true, amount: 0.15 }}
          onViewportEnter={entry => entry?.target.classList.add('arrived')}
          key={project.id} data-project={project.id} className="work-item">
          <div className="work-image">
            <ProjectVisual project={project} className="rounded-2xl shadow-xl"/>
          </div>
          <div className="pt-5">
            <div className="eyebrow flex items-center gap-3"><span>0{index + 1}</span><span className="w-6 border-t border-current"/>{project.badgeCategory}</div>
            <h3 className="font-bold text-2xl sm:text-3xl mt-2 text-balance">{project.title.split(' — Enterprise')[0]}</h3>
            <p className="mt-3 text-stone-600 leading-relaxed text-[15px] max-w-2xl">{project.summary}</p>
            <p className="font-mono text-xs leading-6 mt-3">{project.technologies.slice(0, 4).map((tech, i) => (
                <span key={tech} className="work-tag">{i > 0 && ' / '}{tech}</span>
              ))}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
