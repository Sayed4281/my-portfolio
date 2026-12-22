import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolioData';
import ProjectVisual from './ProjectVisual';

export default function FeaturedProjectsShowcase({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="work-grid">
      {projects.map((project, index) => (
        <article key={project.id} data-project={project.id} className="work-item">
          <Link href={'/projects/' + project.id} className="group block h-full rounded-3xl">
            <div className="work-image">
              <ProjectVisual project={project} className="rounded-2xl shadow-xl"/>
              <span className="work-arrow"><ArrowUpRight size={22}/></span>
            </div>
            <div className="pt-5">
              <div className="eyebrow flex items-center gap-3"><span>0{index + 1}</span><span className="w-6 border-t border-current"/>{project.badgeCategory}</div>
              <h3 className="font-bold text-2xl sm:text-3xl mt-2 text-balance">{project.title.split(' — Enterprise')[0]}</h3>
              <p className="mt-3 text-stone-600 leading-relaxed text-[15px] max-w-2xl">{project.summary}</p>
              <p className="font-mono text-xs leading-6 mt-3">{project.technologies.slice(0,4).join('  /  ')}</p>
              <span className="inline-flex items-center gap-2 font-semibold text-sm text-blue-700 mt-4 group-hover:underline">View case study <ArrowUpRight size={16}/></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
