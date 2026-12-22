'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { WorkExperience } from '@/data/portfolioData';

interface AboutTimelineClientProps {
  workExperience: WorkExperience[];
}

export default function AboutTimelineClient({ workExperience }: AboutTimelineClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-9 space-y-3">
      {/* Static Track */}
      <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-white/10 rounded-full" />
      {/* Scroll-Drawn Acid-Lime Progress Line */}
      <motion.div
        style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
        className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#B8F83D] rounded-full"
      />

      {workExperience.map((job, idx) => (
        <motion.div
          key={`${job.company}-${job.role}`}
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl bg-[#14171F] border border-white/10 p-6 sm:p-7 hover:border-[#B8F83D]/45 transition-colors"
        >
          {/* Timeline Node Dot */}
          <span
            className={`absolute -left-[29px] sm:-left-[41px] top-7 w-3 h-3 rounded-full border-2 border-[#0B0D11] ${
              job.isCurrent ? 'bg-[#B8F83D]' : 'bg-white/40'
            }`}
          />

          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#F7F6F2]">
                  {job.role}
                </h3>
                {job.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B8F83D] text-[#0B0D11] text-[10px] font-mono font-bold">
                    CURRENT
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-[#B8F83D] flex items-center gap-2">
                <Briefcase size={14} />
                <span>{job.company}</span>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} className="text-[#B8F83D]" />
                {job.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} />
                {job.location} &bull; {job.type}
              </span>
            </div>
          </div>

          <details className="fold border-white/20" open={idx===0}>
          <summary>Responsibilities &amp; tools</summary>
          <ul className="space-y-2 mb-5 mt-4">
            {job.responsibilities.map((resp, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8F83D] mt-2 shrink-0" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
            {job.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] font-mono text-[#D1D5DB]"
              >
                {tech}
              </span>
            ))}
          </div>
          </details>
        </motion.div>
      ))}
    </div>
  );
}
