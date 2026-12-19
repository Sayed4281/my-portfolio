'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { ProjectItem } from '@/data/portfolioData';

interface ProjectsClientViewProps {
  projects: ProjectItem[];
}

export default function ProjectsClientView({ projects }: ProjectsClientViewProps) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-10 sm:py-14 bg-[#F7F6F2] border-t border-[#E2E0D8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-semibold transition-colors ${
                  active
                    ? 'text-[#F7F6F2]'
                    : 'text-[#4B5563] hover:text-[#0B0D11] bg-white border border-[#E2E0D8]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="projectFilterPill"
                    className="absolute inset-0 bg-[#0B0D11] rounded-full"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Unboxed Alternating Split Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="divide-y divide-[#E2E0D8]"
          >
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="py-12 sm:py-16 lg:py-20 first:pt-2"
                >
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    {/* Image Side */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#ECEAE3] group shadow-[0_20px_50px_-20px_rgba(11,13,17,0.18)]">
                        <ProjectVisual
                          project={project}
                          className="group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                        />
                      </div>
                    </div>

                    {/* Editorial Content Side */}
                    <div
                      className={`lg:col-span-5 space-y-4 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-[#1D4ED8]">
                          0{idx + 1} / {project.badgeCategory}
                        </span>
                        <span className="font-mono text-xs text-[#6B7280]">
                          {project.status}
                        </span>
                      </div>

                      <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-[32px] text-[#0B0D11] tracking-tight leading-[1.12]">
                        {project.title}
                      </h2>

                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Business Problem, Solution & Contribution */}
                      <div className="space-y-2 pt-1 text-xs text-[#4B5563] leading-relaxed border-t border-[#E2E0D8]">
                        <p className="pt-2.5">
                          <span className="font-mono font-bold text-[#0B0D11] uppercase">Problem: </span>
                          {project.problem}
                        </p>
                        <p>
                          <span className="font-mono font-bold text-[#0B0D11] uppercase">Solution: </span>
                          {project.architecture}
                        </p>
                        <p>
                          <span className="font-mono font-bold text-[#1D4ED8] uppercase">Contribution: </span>
                          {project.role}
                        </p>
                      </div>

                      {/* Major Functionalities */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                        {project.modules.map((mod) => (
                          <div
                            key={mod}
                            className="flex items-center gap-2 text-xs text-[#0B0D11]"
                          >
                            <CheckCircle2 size={13} className="text-[#1D4ED8] shrink-0" />
                            <span className="truncate">{mod}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technology Stack */}
                      <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 font-mono text-xs text-[#4B5563] pt-1">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="inline-flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#1D4ED8]" />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      {/* Live Link */}
                      {project.link && (
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm btn-ink"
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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
