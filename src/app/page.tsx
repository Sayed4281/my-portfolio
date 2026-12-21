import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Code,
  Rocket,
  Lightbulb,
  Users,
} from 'lucide-react';
import HomeHeroClient from '@/components/HomeHeroClient';
import FeaturedProjectsShowcase from '@/components/FeaturedProjectsShowcase';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: 'Sayed Shahloob P — Full-Stack Software Developer | Technical Project Lead',
  description:
    'I build scalable enterprise applications, ERP/HRMS platforms, financial management systems and business solutions.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const { personal, credibilityStats, strengths, projects, workflowSteps } =
    PORTFOLIO_DATA;
  const featuredProjects = projects.filter(project => project.isFeatured);

  return (
    <div className="min-h-screen">
      {/* 1. BONE HERO WITH SCROLL PARALLAX */}
      <HomeHeroClient personal={personal} />

      {/* 2. DEEP INK BAND: ANIMATED CREDIBILITY STATS */}
      <section className="bg-[#0B0D11] text-[#F7F6F2] py-12 sm:py-16 border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {credibilityStats.map((stat, idx) => (
              <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 0.08}>
                <div className="space-y-1.5">
                  <div className="text-4xl sm:text-5xl font-heading font-black text-[#B8F83D] tracking-tight">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-[#9CA3AF] uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BONE SECTION: STAGGERED STRENGTHS & INTERACTIVE FEATURED PROJECTS */}
      <section className="py-14 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
          {/* Featured Projects Split Showcase */}
          <div className="space-y-10">
            <ScrollReveal animation="fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                    Portfolio
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#0B0D11] tracking-tight">
                    Featured projects
                  </h2>
                </div>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm btn-outline-ink self-start md:self-auto"
                >
                  <span>View All {projects.length} Projects</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </ScrollReveal>

            <FeaturedProjectsShowcase projects={featuredProjects} />
          </div>
          {/* Strengths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {strengths.map((item, idx) => (
              <ScrollReveal key={item.title} animation="fade-up" delay={idx * 0.08}>
                <div className="studio-card p-6 h-full group active:scale-[0.98] transition-transform">
                  <div className="w-11 h-11 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] flex items-center justify-center text-[#0B0D11] mb-4 group-hover:bg-[#0B0D11] group-hover:text-[#B8F83D] group-hover:rotate-3 transition-all">
                    {idx === 0 && <Code size={20} />}
                    {idx === 1 && <Rocket size={20} />}
                    {idx === 2 && <Lightbulb size={20} />}
                    {idx === 3 && <Users size={20} />}
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#0B0D11] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* 4. DEEP INK BAND: 5-STEP PROCESS */}
      <section className="py-16 sm:py-24 bg-[#0B0D11] text-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-12">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8F83D]">
                  Execution Process
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-tight">
                  From Discovery to Production
                </h2>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-mono text-[#B8F83D] hover:underline self-start md:self-auto"
              >
                <span>Experience &amp; Tech Stack</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Connecting Progress Line (Desktop) */}
            <div className="hidden lg:block absolute top-9 left-8 right-8 h-[1px] bg-white/10 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {workflowSteps.map((step, idx) => (
                <ScrollReveal key={step.step} animation="fade-up" delay={idx * 0.08}>
                  <div className="rounded-2xl bg-[#14171F] border border-white/10 p-6 h-full hover:border-[#B8F83D]/60 transition-colors">
                    <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#B8F83D] text-[#0B0D11] mb-4">
                      {step.step}
                    </span>
                    <h3 className="font-heading font-bold text-base text-[#F7F6F2] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
