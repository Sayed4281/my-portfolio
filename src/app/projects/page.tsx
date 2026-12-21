import type { Metadata } from 'next';
import ProjectsClientView from '@/components/ProjectsClientView';
import ScrollReveal from '@/components/ScrollReveal';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: 'Projects — Sayed Shahloob P | Enterprise ERP, HMS, HRMS & Financial Systems',
  description:
    'Enterprise ERP platforms, hospitality accounting systems, financial management PWAs, HRMS, and real-time web applications engineered by Sayed Shahloob P.',
  openGraph: { url: '/projects', title: 'Projects — Sayed Shahloob P', images: ['/sayed.png'] },
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <section className="pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <ScrollReveal animation="fade-down">
              <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                Selected Engineering Work
              </span>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.06}>
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-heading font-black text-[#0B0D11] tracking-[-0.04em] leading-[1.05]">
                Enterprise Systems &amp; Applications<span className="text-[#1D4ED8]">.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.12}>
              <p className="text-[#4B5563] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
                Production ERP, hospitality accounting, financial tracking, workforce HRMS, and real-time operational software—built with strict backend integrity and clean frontend architecture.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ProjectsClientView projects={projects} />
    </div>
  );
}
