import type { Metadata } from 'next';
import Link from 'next/link';
import HomeHeroClient from '@/components/HomeHeroClient';
import FeaturedProjectsShowcase from '@/components/FeaturedProjectsShowcase';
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
  const {personal, projects, credibilityStats, workflowSteps} = PORTFOLIO_DATA;
  return <>
    <div className="home-intro">
      <HomeHeroClient personal={personal}/>
      <div className="bg-[#0B0D11] text-white">
        <div className="hero-stats shell grid grid-cols-2 md:grid-cols-4 gap-y-6 py-8 md:py-10">
          {credibilityStats.map(({value,label},i) => <div key={label} className="border-l border-white/25 pl-4 sm:pl-7">
            <div className="font-heading text-3xl sm:text-4xl font-bold text-[#B8F83D]">
              {i < 2 ? <AnimatedCounter value={i === 0 ? String(projects.length) : value}/> : value}
            </div>
            <p className="text-xs sm:text-sm text-stone-300 mt-1">{label}</p>
          </div>)}
        </div>
      </div>
    </div>
    <section className="shell space-block">
      <div className="flex flex-wrap justify-between items-end gap-5 mb-9">
        <div><p className="eyebrow">Selected work</p><h2 className="display">Featured projects.</h2></div>
        <Link href="/projects" className="action btn-outline-ink">All {projects.length} projects ↗</Link>
      </div>
      <FeaturedProjectsShowcase projects={projects.filter(p => p.isFeatured)}/>
    </section>
    <section className="shell border-t border-stone-300 space-block">
      <div className="eyebrow">How I work</div>
      <h2 className="display">From brief to release.</h2>
      <ol className="process mt-10">
        {workflowSteps.map(item => <li key={item.step}>
          <span>{item.step}</span>
          <div><h3 className="text-lg font-bold">{item.title}</h3>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">{item.desc}</p></div>
        </li>)}
      </ol>
      <Link href="/about#experience" className="inline-block mt-8 text-blue-700 font-semibold">Explore my experience ↗</Link>
    </section>
  </>;
}
