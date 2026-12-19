'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Search,
  BarChart3,
  ShieldCheck,
  Lock,
  Radio,
  Webhook,
  Smartphone,
  MonitorSmartphone,
  FlaskConical,
  CheckSquare,
  Kanban,
  Gauge,
  Code2,
  Cloud,
} from 'lucide-react';
import { TechSkillGroup } from '@/data/portfolioData';

interface AboutTechStackClientProps {
  techSkillGroups: TechSkillGroup[];
}

function TechBrandIcon({ name }: { name: string }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0EA5E9]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <circle cx="12" cy="12" r="10" fill="#0B0D11" />
          <path d="M8.5 16V8h1.4l5.3 6.9V8h1.3v8h-1.3L9.8 9.2V16H8.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path d="M7.2 11.2h5v1.4h-1.7v5.6H8.9v-5.6H7.2v-1.4Zm6.3 5.4c.4.3.9.5 1.5.5.6 0 1-.2 1-.6 0-.4-.3-.5-1.1-.8-1.1-.4-1.7-.9-1.7-1.9 0-1.1.9-1.9 2.3-1.9.7 0 1.3.2 1.8.4l-.4 1.3c-.4-.2-.8-.3-1.3-.3-.6 0-.9.2-.9.5 0 .4.3.5 1.1.8 1.2.4 1.7 1 1.7 1.9 0 1.1-.9 2-2.5 2-.8 0-1.6-.2-2-.5l.5-1.5Z" fill="#fff" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path d="M10.8 16.5c0 1.3-.7 2-1.9 2-.8 0-1.4-.3-1.8-.9l1-.7c.2.3.5.5.8.5.4 0 .6-.2.6-.9v-4.8h1.3v4.8Zm2 .4c.4.4 1 .6 1.6.6.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9-1-.3-1.7-.8-1.7-1.8 0-1 .8-1.8 2.1-1.8.8 0 1.4.2 1.8.6l-.5 1.1c-.3-.3-.8-.5-1.2-.5-.5 0-.8.2-.8.5 0 .4.3.5 1.1.8 1.1.4 1.7.9 1.7 1.9 0 1.1-.9 1.9-2.3 1.9-.9 0-1.7-.3-2.2-.8l.5-1Z" fill="#0B0D11" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#06B6D4]" fill="currentColor">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      );
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E34F26]" fill="currentColor">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.2 4.5.3 3.4h6.8l-.2 2.4-2.1.6-2.1-.6-.1-1.4H7.7l.3 3.1 4 1.1 4-1.1.5-5.8H9.5l-.2-1.9h7.4l.2-1.8H7.2Z" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#1572B6]" fill="currentColor">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.3 4.5.2 1.8h7.1l-.2 1.9H7.6l.2 1.8h6.4l-.3 2.4-1.9.6-1.9-.6-.1-1.3H8l.2 2.9 3.8 1.1 3.8-1.1.6-6.2.1-1.5.2-1.8H7.3Z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#16A34A]" fill="currentColor">
          <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Zm0 2.3 6.5 3.7v7.5L12 19.2l-6.5-3.7V8L12 4.3Zm-.7 4.4v6.6h1.4V8.7h-1.4Z" />
        </svg>
      );
    case 'Express.js':
      return <span className="font-mono font-black text-sm tracking-tighter text-[#0B0D11]">ex</span>;
    case 'REST APIs':
      return <Webhook size={20} className="text-[#1D4ED8]" />;
    case 'Authentication':
      return <Lock size={20} className="text-[#0B0D11]" />;
    case 'RBAC':
      return <ShieldCheck size={20} className="text-[#16A34A]" />;
    case 'WebSockets':
      return <Radio size={20} className="text-[#1D4ED8]" />;
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#336791]" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="7" rx="7" ry="3.5" />
          <path d="M5 7v10c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5V7" />
          <path d="M5 12c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#16A34A]" fill="currentColor">
          <path d="M12 2.5C9.5 6 7 9.2 7 13.2c0 3.3 2 5.9 4.5 7.2v1.6h1v-1.6c2.5-1.3 4.5-3.9 4.5-7.2 0-4-2.5-7.2-5-10.7Zm0 15.8c-.4-.3-.6-.6-.6-1.1V8.6c0-.3.3-.6.6-.6s.6.3.6.6v8.6c0 .5-.2.8-.6 1.1Z" />
        </svg>
      );
    case 'Firebase Firestore':
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M5.5 17.2 7.6 4.1c.1-.5.8-.6 1-.1l2.2 4.2 3.1-2.6c.4-.3 1-.1 1.1.4L18.5 17.2l-6.5 3.8-6.5-3.8Z" fill="#F59E0B" />
          <path d="M5.5 17.2 11 9.5l7.5 7.7-6.5 3.8-6.5-3.8Z" fill="#FBBF24" />
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#10B981]" fill="currentColor">
          <path d="M13.5 21.1c-.5.6-1.5.2-1.5-.6V13h7.2c1 0 1.5 1.1.9 1.9l-6.6 6.2ZM10.5 2.9c.5-.6 1.5-.2 1.5.6V11H4.8c-1 0-1.5-1.1-.9-1.9l6.6-6.2Z" />
        </svg>
      );
    case 'Prisma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0B0D11]" fill="currentColor">
          <path d="M12.2 2.5 4.2 16.8c-.3.5 0 1.2.6 1.4l6.8 2.9c.4.2.9.2 1.3 0l6.6-3.1c.6-.3.8-1 .5-1.5L13.4 2.6c-.3-.6-1-.6-1.2-.1Zm.8 3.6 4.7 10-4.7 2.2V6.1Z" />
        </svg>
      );
    case 'Redux Toolkit':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#764ABC]" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <path d="M7.5 16.5c-2.5-1.5-3.2-5-1.5-8 1.7-3 5.2-4 8-2.5" />
          <path d="M16.5 16.5c2.5-1.5 3.2-5 1.5-8-1.7-3-5.2-4-8-2.5" />
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M6.8 14.5c2.9 2.1 7.3 2.5 10.8.8" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.4 13.8 18.6 15l-1.1 2.1" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="4.5" y="12" fontSize="7.5" fontWeight="800" fill="#0B0D11" fontFamily="monospace">AWS</text>
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0284C7]" fill="currentColor">
          <path d="M4 13h16.5c-.2 3.8-3 6.5-7.8 6.5-4.9 0-8.2-2.6-8.7-6.5Zm3-3.5h2.5V12H7V9.5Zm3.2 0h2.5V12h-2.5V9.5Zm3.2 0h2.5V12h-2.5V9.5Zm-3.2-3h2.5V9h-2.5V6.5Zm3.2 0h2.5V9h-2.5V6.5Z" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0B0D11]" fill="currentColor">
          <path d="M12 4 22 20H2L12 4Z" />
        </svg>
      );
    case 'Cloudflare':
      return <Cloud size={20} className="text-[#F97316]" />;
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F05032]" fill="currentColor">
          <path d="M21.4 10.6 13.4 2.6c-.8-.8-2-.8-2.8 0L8.8 4.4l2.1 2.1c.5-.2 1.1-.1 1.5.3.4.4.5 1 .3 1.5l2 2c.5-.2 1.1-.1 1.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.4-.4-.5-1-.3-1.5l-1.9-1.9v5c.2.1.3.2.5.4.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.3.6-.4V9.2c-.2-.1-.4-.2-.6-.4-.4-.4-.5-1-.3-1.5L7.7 5.5 2.6 10.6c-.8.8-.8 2 0 2.8l8 8c.8.8 2 .8 2.8 0l8-8c.8-.8.8-2 0-2.8Z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0B0D11]" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'API Integration':
      return <Code2 size={20} className="text-[#1D4ED8]" />;
    case 'PWA':
      return <Smartphone size={20} className="text-[#16A34A]" />;
    case 'Responsive Design':
      return <MonitorSmartphone size={20} className="text-[#0B0D11]" />;
    case 'Testing':
      return <FlaskConical size={20} className="text-[#16A34A]" />;
    case 'UAT':
      return <CheckSquare size={20} className="text-[#1D4ED8]" />;
    case 'Agile/Scrum':
      return <Kanban size={20} className="text-[#0B0D11]" />;
    case 'Technical SEO':
      return <Search size={20} className="text-[#16A34A]" />;
    case 'JSON-LD':
      return <Code2 size={20} className="text-[#16A34A]" />;
    case 'Google Search Console':
      return <BarChart3 size={20} className="text-[#16A34A]" />;
    case 'Core Web Vitals':
      return <Gauge size={20} className="text-[#16A34A]" />;
    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
          <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" fill="#1ABCFE" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
        </svg>
      );
    default:
      return <Wrench size={20} className="text-[#0B0D11]" />;
  }
}

export default function AboutTechStackClient({ techSkillGroups }: AboutTechStackClientProps) {
  const tabs = ['All', ...techSkillGroups.map((g) => g.category)];
  const [activeTab, setActiveTab] = useState('All');

  const visibleItems =
    activeTab === 'All'
      ? Array.from(new Set(techSkillGroups.flatMap((g) => g.items)))
      : techSkillGroups.find((g) => g.category === activeTab)?.items || [];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="studio-card p-6 sm:p-8 flex flex-col gap-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E0D8] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#0B0D11] text-[#B8F83D] flex items-center justify-center shrink-0">
              <Wrench size={18} />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#0B0D11]">
                Tools &amp; Technologies
              </h3>
              <p className="text-xs text-[#6B7280]">
                Filter by Frontend, Backend, Database, ORM &amp; State, Cloud, Engineering, or SEO
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative shrink-0 px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-colors ${
                  active
                    ? 'text-[#F7F6F2]'
                    : 'text-[#4B5563] hover:text-[#0B0D11] bg-[#F7F6F2] border border-[#E2E0D8]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="skillsTabPill"
                    className="absolute inset-0 bg-[#0B0D11] rounded-full"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Brand Icon Tile Grid */}
        <motion.div
          layout
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((name) => (
              <motion.div
                key={name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] hover:border-[#16A34A] hover:bg-white p-3.5 flex flex-col items-center justify-center text-center gap-2 transition-colors group"
              >
                <div className="w-8 h-8 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TechBrandIcon name={name} />
                </div>
                <span className="text-[11px] font-semibold text-[#0B0D11] leading-tight">
                  {name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
