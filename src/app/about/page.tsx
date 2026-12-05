import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Download,
  GraduationCap,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import AboutTechStackClient from '@/components/AboutTechStackClient';
import AboutTimelineClient from '@/components/AboutTimelineClient';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: 'About Me — Sayed Shahloob P | Software Developer & Technical Lead',
  description:
    'Detailed background, technical skills, professional experience timeline, and education of Sayed Shahloob P.',
};

export default function AboutPage() {
  const { personal, techStack, workExperience, education, services } = PORTFOLIO_DATA;

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      {/* 1. BONE EDITORIAL BIO */}
      <section className="pt-12 sm:pt-18 pb-16 sm:pb-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal animation="fade-down">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                  About Me
                </span>
              </ScrollReveal>

              <ScrollReveal animation="fade-up" delay={0.06}>
                <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-heading font-black text-[#0B0D11] tracking-[-0.04em] leading-[1.05]">
                  Engineering clean, scalable software with purpose<span className="text-[#1D4ED8]">.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal animation="fade-up" delay={0.12}>
                <p className="text-sm sm:text-base font-mono font-semibold text-[#1D4ED8]">
                  {personal.roleTag}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fade-up" delay={0.18}>
                <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed max-w-2xl">
                  {personal.story}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fade-up" delay={0.24}>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#0B0D11]">
                  <MapPin size={14} className="text-[#1D4ED8]" />
                  <span>{personal.location}</span>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="fade-up" delay={0.28}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={personal.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm btn-ink"
                  >
                    <Download size={15} />
                    <span>Download Resume</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm btn-outline-ink group"
                  >
                    <span>Let&apos;s Work Together</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2rem] bg-white border border-[#E2E0D8] p-3.5 shadow-[0_24px_60px_-24px_rgba(11,13,17,0.12)]">
                <div className="aspect-[4/4.3] rounded-[1.5rem] overflow-hidden bg-[#ECEAE3]">
                  <img
                    src="/sayed.png"
                    alt={personal.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP INK STICKY SPLIT-SCREEN CAREER TIMELINE */}
      <section id="experience" className="py-16 sm:py-24 bg-[#0B0D11] text-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8F83D]">
                Career Timeline
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-tight leading-tight">
                Work Experience &amp; Leadership
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                From leading ERP sprints and shipping multi-tenant systems at Hirush Global LLP to building cross-platform apps and optimizing Core Web Vitals.
              </p>
            </div>

            <div className="lg:col-span-8">
              <AboutTimelineClient workExperience={workExperience} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. BONE CAPABILITIES, EDUCATION & TECH STACK */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-20">
          {/* Core Capabilities (Services) */}
          <div id="capabilities" className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                What I Deliver
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B0D11]">
                Core Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((service, idx) => (
                <ScrollReveal key={service.id} animation="fade-up" delay={idx * 0.06}>
                  <div className="studio-card p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#0B0D11] text-[#B8F83D]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-[#0B0D11] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-4">
                        {service.shortDesc}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-4 border-t border-[#E2E0D8]">
                      {service.deliverables.map((del) => (
                        <li key={del} className="flex items-center gap-2 text-xs text-[#0B0D11]">
                          <CheckCircle2 size={13} className="text-[#1D4ED8] shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                Academics
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B0D11]">
                Education &amp; Credentials
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {education.map((edu, idx) => (
                <ScrollReveal key={edu.degree} animation="fade-up" delay={idx * 0.08}>
                  <div className="studio-card p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] flex items-center justify-center text-[#0B0D11]">
                          <GraduationCap size={18} />
                        </div>
                        <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#0B0D11] text-[#B8F83D]">
                          {edu.grade}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-[#0B0D11] mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-[#1D4ED8] mb-3">{edu.institution}</p>
                      {edu.description && (
                        <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#E2E0D8] text-xs font-mono text-[#6B7280]">
                      {edu.period} &bull; {edu.location}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                Tech Stack
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B0D11]">
                Tools &amp; Technologies
              </h2>
            </div>

            <AboutTechStackClient techStack={techStack} />
          </div>
        </div>
      </section>
    </div>
  );
}
