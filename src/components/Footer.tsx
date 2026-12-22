'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Instagram } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  const {personal} = PORTFOLIO_DATA;
  const path = usePathname();
  return <footer className="bg-[#0b0d11] text-white">
    <div className="shell">
      {path !== '/contact' && <div className="flex flex-wrap items-center justify-between gap-6 py-12 sm:py-16 border-b border-white/20">
        <div><p className="eyebrow !text-[#B8F83D]">Available for projects and roles</p>
        <h2 className="display">Have a project in mind?</h2></div>
        <Link href="/contact" className="action btn-lime">Let’s talk <ArrowUpRight size={18}/></Link>
      </div>}
      <div className="flex flex-wrap gap-5 justify-between items-center py-7">
        <a className="text-sm hover:underline break-all" href={'mailto:' + personal.email}>{personal.email}</a>
        <nav aria-label="Footer" className="flex gap-5 text-sm"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link></nav>
        <div className="flex gap-4">
          {Object.entries({github:Github,linkedin:Linkedin,instagram:Instagram,whatsapp:WhatsAppIcon}).map(([key,Icon]) =>
            <a key={key} aria-label={key} href={personal.socials[key as keyof typeof personal.socials]} className="hover:text-[#B8F83D] py-2"><Icon size={19}/></a>)}
        </div>
      </div>
      <div className="flex gap-3 justify-between items-center pr-16 border-t border-white/20 py-6 text-xs text-stone-300">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <button className="flex items-center gap-1 group p-2" onClick={()=>window.scrollTo({top:0})}>Top <ArrowUp className="group-hover:-translate-y-1 transition-transform" size={15}/></button>
      </div>
    </div>
  </footer>;
}
