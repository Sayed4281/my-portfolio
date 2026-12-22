import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectPreview from '@/components/ProjectPreview';
import ProjectDemo from '@/components/ProjectDemo';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

const { projects } = PORTFOLIO_DATA;
type Props = { params: { id: string } };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export function generateMetadata({ params }: Props) {
  const project = projects.find(p => p.id === params.id);
  if (!project) notFound();
  const title = project.title + ' — Sayed Shahloob P';
  const url = '/projects/' + project.id;
  return {
    title, description: project.summary, alternates: { canonical: url },
    openGraph: { title, url, description: project.summary, images: [project.image] },
  };
}

export default function CaseStudy({ params }: Props) {
  const index = projects.findIndex(p => p.id === params.id);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article data-project={project.id} className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20">
      <Link href="/projects" className="font-mono text-sm text-blue-700 hover:underline">← All projects</Link>
      <header className="grid lg:grid-cols-2 gap-9 items-center mt-9 mb-14">
        <div className="space-y-5">
          <p className="eyebrow">{project.badgeCategory} / {project.status}</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">{project.title}</h1>
          <p className="leading-relaxed text-gray-600">{project.summary}</p>
          {project.link && <a className="inline-block btn-ink rounded-full px-5 py-3" href={project.link}>Visit live site ↗</a>}
        </div>
        <ProjectPreview project={project}/>
      </header>
      <ProjectDemo id={project.id}/>
      {[
        ['The challenge', project.problem],
        ['My contribution', project.role],
        ['Architecture', project.architecture],
      ].map(([title, text]) => (
        <section key={title} className="grid md:grid-cols-3 gap-4 py-8 border-t border-stone-300">
          <h2 className="font-bold text-2xl">{title}</h2>
          <p className="md:col-span-2 leading-7 text-gray-700">{text}</p>
        </section>
      ))}
      <section className="p-7 sm:p-10 bg-[#0B0D11] text-white rounded-3xl">
        <h2 className="text-2xl font-bold">Key features</h2>
        <ul className="grid sm:grid-cols-2 gap-3 mt-6 list-disc pl-5 marker:text-[#B8F83D]">
          {project.modules.map(item => <li key={item}>{item}</li>)}
        </ul>
        <p className="font-mono text-sm text-[#B8F83D] mt-8">{project.technologies.join(' · ')}</p>
      </section>
      <Link href={'/projects/' + next.id} className="block mt-10 text-xl font-semibold text-blue-700 hover:underline">Next project · {next.title} →</Link>
    </article>
  );
}
