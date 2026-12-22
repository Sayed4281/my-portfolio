import type { Metadata } from 'next';
import ProjectsClientView from '@/components/ProjectsClientView';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: 'Projects — Sayed Shahloob P | Enterprise ERP, HMS, HRMS & Financial Systems',
  description:
    'Enterprise ERP platforms, hospitality accounting systems, financial management PWAs, HRMS, and a multimedia portfolio engineered by Sayed Shahloob P.',
  openGraph: { url: '/projects', title: 'Projects — Sayed Shahloob P', images: ['/sayed.png'] },
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  return <>
    <div className="shell pt-10 sm:pt-16 pb-8">
      <p className="eyebrow">Portfolio / {PORTFOLIO_DATA.projects.length} projects</p>
      <h1 className="display">Selected work<span className="text-blue-700">.</span></h1>
      <p className="text-stone-600 mt-4 max-w-xl">Explore the decisions behind my projects, from preventing double bookings to tracking payroll.</p>
    </div>
    <ProjectsClientView projects={PORTFOLIO_DATA.projects}/>
  </>;
}
