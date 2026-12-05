'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechItem {
  name: string;
  category: string;
  icon: string;
}

interface AboutTechStackClientProps {
  techStack: TechItem[];
}

export default function AboutTechStackClient({ techStack }: AboutTechStackClientProps) {
  const uniqueCategories = Array.from(new Set(techStack.map((t) => t.category)));
  const filterTabs = ['All', ...uniqueCategories];
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleCategories =
    activeCategory === 'All' ? uniqueCategories : [activeCategory];

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-xs font-mono font-semibold transition-colors ${
                active
                  ? 'text-[#F7F6F2]'
                  : 'text-[#4B5563] hover:text-[#0B0D11] bg-white border border-[#E2E0D8]'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="techFilterPill"
                  className="absolute inset-0 bg-[#0B0D11] rounded-full"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Grouped Editorial Category Rows */}
      <div className="divide-y divide-[#E2E0D8] border-y border-[#E2E0D8]">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category, idx) => {
            const items = techStack.filter((t) => t.category === category);
            return (
              <motion.div
                key={category}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="py-6 sm:py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-center"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                    0{idx + 1} /
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0B0D11]">
                    {category}
                  </h3>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2.5">
                  {items.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E2E0D8] text-xs sm:text-sm font-medium text-[#0B0D11] hover:bg-[#0B0D11] hover:text-[#F7F6F2] hover:border-[#0B0D11] transition-all cursor-default group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] group-hover:bg-[#B8F83D] transition-colors" />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
