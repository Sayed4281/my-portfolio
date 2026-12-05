'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { ProjectItem } from '@/data/portfolioData';

interface FeaturedProjectsShowcaseProps {
  projects: ProjectItem[];
}

export default function FeaturedProjectsShowcase({ projects }: FeaturedProjectsShowcaseProps) {
  return (
    <div className="divide-y divide-[#E2E0D8] border-t border-[#E2E0D8]">
      {projects.map((project, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="py-10 sm:py-14 lg:py-16 last:pb-0"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Visual Side */}
              <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#ECEAE3] group shadow-[0_20px_50px_-20px_rgba(11,13,17,0.16)]">
                  <ProjectVisual
                    project={project}
                    className="group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>

              {/* Editorial Content Side */}
              <div className={`lg:col-span-5 space-y-4 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#1D4ED8]">
                    0{idx + 1} / {project.badgeCategory}
                  </span>
                  <span className="font-mono text-xs text-[#6B7280]">{project.status}</span>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0B0D11] tracking-tight leading-[1.15]">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[#0B0D11]">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#1D4ED8]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                {project.link && (
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm btn-ink"
                    >
                      <span>Visit Live</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
