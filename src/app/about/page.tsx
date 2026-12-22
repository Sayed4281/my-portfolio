import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AboutTimelineClient from '@/components/AboutTimelineClient';
import AboutTechStackClient from '@/components/AboutTechStackClient';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const metadata: Metadata = {
  title: 'About — Sayed Shahloob P | Full-Stack Software Developer & Technical Project Lead',
  description:
    'Background, backend and full-stack experience, leadership timeline, IEEE ICETI4T 2025 research, education, and technical skills of Sayed Shahloob P.',
  openGraph: { url: '/about', title: 'About — Sayed Shahloob P', images: ['/sayed.png'] },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  const { personal, workExperience, education, services, researchAndAchievements, certifications, languages, techSkillGroups } = PORTFOLIO_DATA;
  const [paper, ...leadership] = researchAndAchievements;
  return <>
    <section className="shell space-block grid md:grid-cols-[1.4fr_1fr] items-center gap-8">
      <div>
        <p className="eyebrow">About me / Kerala, India</p>
        <h1 className="display">Hi, I’m Sayed<span className="text-blue-700">.</span></h1>
        <p className="text-lg sm:text-xl leading-relaxed mt-5 max-w-xl">I build software for the people who run hotels, manage payroll and balance accounts.</p>
        <p className="text-stone-600 mt-4 max-w-xl leading-relaxed">My background in technical SEO shaped how I think about performance. Today I work across Node.js, PostgreSQL and React, plan releases and mentor junior developers.</p>
        <div className="flex flex-wrap gap-3 mt-6"><a className="action btn-ink" download href={personal.resumeUrl}>Download CV ↓</a><Link className="action btn-outline-ink" href="/contact">Let’s talk ↗</Link></div>
      </div>
      <div className="relative aspect-[5/4] rounded-3xl overflow-hidden"><Image priority src={personal.photoUrl} alt="Sayed Shahloob P" fill sizes="(min-width:768px) 490px, 100vw" className="object-cover object-[50%_22%]"/></div>
    </section>
    <section id="experience" className="bg-[#0b0d11] text-white">
      <div className="shell space-block grid lg:grid-cols-[1fr_2fr] items-start gap-8">
        <div className="lg:sticky lg:top-28"><p className="eyebrow !text-[#B8F83D]">Career timeline</p><h2 className="display">Experience.</h2></div>
        <AboutTimelineClient workExperience={workExperience}/>
      </div>
    </section>
    <div className="shell space-block">
      <section id="technologies"><AboutTechStackClient techSkillGroups={techSkillGroups}/></section>
      <section className="mt-14 grid md:grid-cols-2 gap-8 md:gap-14">
        <div id="capabilities"><h2 className="text-3xl font-bold mb-5">What I do</h2>
          {services.map(s => <details className="fold" key={s.id}><summary>{s.title}</summary><p>{s.desc}</p><ul className="mt-3 text-sm list-disc pl-5">{s.deliverables.map(d => <li key={d}>{d}</li>)}</ul></details>)}
        </div>
        <div><h2 className="text-3xl font-bold mb-5">Education &amp; research</h2>
          <div className="p-6 bg-[#e6ecff] rounded-2xl mb-5"><p className="eyebrow">Research / {paper.period}</p><h3 className="font-bold text-xl my-2">{paper.title}</h3><p className="text-sm leading-6">{paper.description}</p></div>
          <details className="fold"><summary>Education · B.Tech CSE</summary>{education.map(item => <p key={item.degree}><strong>{item.degree}</strong><br/>{item.institution} · {item.period} · {item.grade}</p>)}</details>
          <details className="fold"><summary>Certifications &amp; leadership</summary>{certifications.map(c => <p key={c}>{c}</p>)}{leadership.map(l => <p key={l.title}><strong>{l.title}</strong><br/>{l.description}</p>)}</details>
          <p className="mt-5 text-sm">Languages · {languages.join(', ')}</p>
        </div>
      </section>
    </div>
  </>;
}
