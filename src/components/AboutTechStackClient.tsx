'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Search, BarChart3, Store, Mail, Cloud } from 'lucide-react';

interface TechItem {
  name: string;
  category: string;
  icon: string;
}

interface AboutTechStackClientProps {
  techStack: TechItem[];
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
          <path
            d="M8.5 16V8h1.4l5.3 6.9V8h1.3v8h-1.3L9.8 9.2V16H8.5Z"
            fill="#FFFFFF"
          />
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
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#16A34A]" fill="currentColor">
          <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Zm0 2.3 6.5 3.7v7.5L12 19.2l-6.5-3.7V8L12 4.3Zm-.7 4.4v6.6h1.4V8.7h-1.4Z" />
        </svg>
      );
    case 'Express.js':
      return (
        <span className="font-mono font-black text-sm tracking-tighter text-[#0B0D11]">
          ex
        </span>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.5H6.5S4 6.3 4 9.7c0 3.4 2.2 3.3 2.2 3.3h1.3v-1.8s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V4.7S15.8 3 11.9 3Zm-1.8 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z" fill="#3776AB" />
          <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.5h5.5S20 17.7 20 14.3c0-3.4-2.2-3.3-2.2-3.3h-1.3v1.8s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2v2.3S8.2 21 12.1 21Zm1.8-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z" fill="#FFD43B" />
        </svg>
      );
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M5.5 17.2 7.6 4.1c.1-.5.8-.6 1-.1l2.2 4.2 3.1-2.6c.4-.3 1-.1 1.1.4L18.5 17.2l-6.5 3.8-6.5-3.8Z" fill="#F59E0B" />
          <path d="M5.5 17.2 11 9.5l7.5 7.7-6.5 3.8-6.5-3.8Z" fill="#FBBF24" />
        </svg>
      );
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
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#10B981]" fill="currentColor">
          <path d="M13.5 21.1c-.5.6-1.5.2-1.5-.6V13h7.2c1 0 1.5 1.1.9 1.9l-6.6 6.2ZM10.5 2.9c.5-.6 1.5-.2 1.5.6V11H4.8c-1 0-1.5-1.1-.9-1.9l6.6-6.2Z" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F05032]" fill="currentColor">
          <path d="M21.4 10.6 13.4 2.6c-.8-.8-2-.8-2.8 0L8.8 4.4l2.1 2.1c.5-.2 1.1-.1 1.5.3.4.4.5 1 .3 1.5l2 2c.5-.2 1.1-.1 1.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.4-.4-.5-1-.3-1.5l-1.9-1.9v5c.2.1.3.2.5.4.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.3.6-.4V9.2c-.2-.1-.4-.2-.6-.4-.4-.4-.5-1-.3-1.5L7.7 5.5 2.6 10.6c-.8.8-.8 2 0 2.8l8 8c.8.8 2 .8 2.8 0l8-8c.8-.8.8-2 0-2.8Z" />
        </svg>
      );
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
    case 'Prisma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0B0D11]" fill="currentColor">
          <path d="M12.2 2.5 4.2 16.8c-.3.5 0 1.2.6 1.4l6.8 2.9c.4.2.9.2 1.3 0l6.6-3.1c.6-.3.8-1 .5-1.5L13.4 2.6c-.3-.6-1-.6-1.2-.1Zm.8 3.6 4.7 10-4.7 2.2V6.1Z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#0B0D11]" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'Zoho Mail':
      return <Mail size={20} className="text-[#2563EB]" />;
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path d="M6.8 14.5c2.9 2.1 7.3 2.5 10.8.8" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.4 13.8 18.6 15l-1.1 2.1" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="4.5" y="12" fontSize="7.5" fontWeight="800" fill="#0B0D11" fontFamily="monospace">AWS</text>
        </svg>
      );
    case 'Cloudflare':
      return <Cloud size={20} className="text-[#F97316]" />;
    case 'Technical SEO':
      return <Search size={20} className="text-[#16A34A]" />;
    case 'Google Search Console':
      return <BarChart3 size={20} className="text-[#16A34A]" />;
    case 'Google Business Profile':
      return <Store size={20} className="text-[#16A34A]" />;
    default:
      return <Wrench size={20} className="text-[#0B0D11]" />;
  }
}

export default function AboutTechStackClient({ techStack }: AboutTechStackClientProps) {
  return (
    <div className="space-y-6">
      {/* Tools & Technologies Icon Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="studio-card p-6 sm:p-8 flex flex-col gap-6"
      >
        <div className="flex items-center gap-3.5 border-b border-[#E2E0D8] pb-4">
          <div className="w-10 h-10 rounded-xl bg-[#0B0D11] text-[#B8F83D] flex items-center justify-center shrink-0">
            <Wrench size={18} />
          </div>
          <div>
            <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#0B0D11]">
              Tools &amp; Technologies
            </h3>
            <p className="text-xs text-[#6B7280]">Ecosystem &amp; platforms powering delivery</p>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] hover:border-[#16A34A] hover:bg-white p-3.5 flex flex-col items-center justify-center text-center gap-2 transition-all group"
            >
              <div className="w-8 h-8 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TechBrandIcon name={tech.name} />
              </div>
              <span className="text-[11px] font-semibold text-[#0B0D11] leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Uploaded 3D Laptop & Build / Innovate / Develop / Grow Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[1.5rem] overflow-hidden border border-[#E2E0D8] bg-white shadow-sm"
      >
        <img
          src="/tech-workflow-banner.jpg"
          alt="Build, Innovate, Develop, and Grow Engineering Workflow"
          className="w-full h-auto object-cover"
        />
      </motion.div>
    </div>
  );
}
