'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import type { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function HomeHeroClient({ personal }: { personal: typeof PORTFOLIO_DATA.personal }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [-8, 12]);
  const reduced = useReducedMotion();
  return (
    <section className="shell hero grid lg:grid-cols-[1.22fr_1fr] items-center gap-10 py-9">
      <div>
        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="status-dot" /> Available for opportunities
        </div>
        <h1 className="hero-name my-6" aria-label={personal.name}>
          <span>Sayed</span> <span>Shahloob P<b className="text-blue-700">.</b></span>
        </h1>
        <p className="font-heading font-bold text-lg sm:text-2xl tracking-tight">Full-stack developer &amp; technical project lead</p>
        <p className="mt-3 max-w-lg text-stone-600 leading-relaxed">I design the databases, APIs and interfaces behind hotel bookings, payroll and accounting, and lead teams through release.</p>
        <div className="hero-actions flex flex-wrap gap-3 mt-7">
          <Link href="/projects" className="action btn-ink">View projects <ArrowUpRight size={17}/></Link>
          <a href={personal.resumeUrl} download={personal.resumeDownloadName} className="action btn-outline-ink">Download CV <Download size={16}/></a>
        </div>
        <div className="hero-socials flex gap-1 items-center mt-6">
          {[
            {Icon: Github, url: personal.socials.github, name: 'GitHub'},
            {Icon: Linkedin, url: personal.socials.linkedin, name: 'LinkedIn'},
            {Icon: WhatsAppIcon, url: personal.socials.whatsapp, name: 'WhatsApp'},
            {Icon: Mail, url: personal.socials.email, name: 'Email'},
          ].map(({Icon,url,name}) => <a className="social" key={name} href={url} aria-label={name}><Icon size={18}/></a>)}
        </div>
      </div>
      <div className="portrait relative rounded-[28px] overflow-hidden aspect-[1.03] max-w-[540px] w-full justify-self-center">
        <motion.div className="absolute -inset-4" style={{y: reduced ? 0 : y}}>
          <Image src="/sayed.png" priority fill sizes="(min-width: 640px) 580px, 100vw" alt="Sayed Shahloob P working at his laptop" className="object-cover"/>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 p-6 pt-20 bg-gradient-to-t from-black/90 to-transparent flex items-end justify-between text-white">
          <span className="font-mono text-xs flex items-center gap-2"><MapPin size={15} color="#B8F83D"/> Kerala, India</span>
          <span className="font-mono text-xs">Perinthalmanna</span>
        </div>
      </div>
    </section>
  );
}
