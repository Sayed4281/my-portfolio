'use client';

import Link from 'next/link';
import {
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowUp,
  ArrowUpRight,
  Instagram,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import BrandLogo from './BrandLogo';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal } = PORTFOLIO_DATA;

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const servicesList = [
    'Enterprise ERP Systems',
    'Full-Stack Web Applications',
    'Technical SEO & Audits',
    'UI/UX Engineering',
    'AI & Workflow Automation',
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0D11] text-[#F7F6F2] pt-14 sm:pt-18 pb-8 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Editorial Statement Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-[#B8F83D]">
              <span className="w-2 h-2 rounded-full bg-[#B8F83D] animate-pulse" />
              <span>Available for freelance &amp; full-time roles</span>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight leading-[1.08]">
              Let&apos;s build something{' '}
              <span className="text-[#B8F83D]">remarkable.</span>
            </h3>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm btn-lime self-start lg:self-auto group"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 py-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo dark />
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
              Full-Stack Software Developer and Technical Project Lead engineering enterprise ERP/HMS platforms, backend REST APIs, and scalable web applications.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D1D5DB]">
                <MapPin size={14} className="text-[#B8F83D] shrink-0" />
                <span>{personal.location}</span>
              </div>
              <a
                href={personal.resumeUrl}
                download={personal.resumeDownloadName}
                className="text-xs font-mono text-[#B8F83D] hover:underline"
              >
                Download CV (PDF) &rarr;
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-mono text-xs text-[#9CA3AF] uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#D1D5DB] hover:text-[#B8F83D] transition-colors inline-flex items-center gap-1.5 font-medium"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-mono text-xs text-[#9CA3AF] uppercase tracking-widest">
              Expertise
            </h4>
            <ul className="space-y-2.5">
              {servicesList.map((service) => (
                <li key={service} className="text-sm text-[#9CA3AF]">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-mono text-xs text-[#9CA3AF] uppercase tracking-widest">
              Direct Contact
            </h4>
            <div className="space-y-2.5">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2.5 text-sm text-[#D1D5DB] hover:text-[#B8F83D] transition-colors"
              >
                <Mail size={15} className="text-[#B8F83D] shrink-0" />
                <span className="truncate">{personal.email}</span>
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="flex items-center gap-2.5 text-sm text-[#D1D5DB] hover:text-[#B8F83D] transition-colors"
              >
                <Phone size={15} className="text-[#B8F83D] shrink-0" />
                <span>{personal.displayPhone}</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2">
              {[
                { icon: Github, href: personal.socials.github, label: 'GitHub' },
                { icon: Linkedin, href: personal.socials.linkedin, label: 'LinkedIn' },
                { icon: WhatsAppIcon, href: personal.socials.whatsapp, label: 'WhatsApp' },
                { icon: Instagram, href: personal.socials.instagram, label: 'Instagram' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:bg-[#B8F83D] hover:text-[#0B0D11] hover:border-[#B8F83D] transition-all"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>
            &copy; {currentYear} <span className="text-[#F7F6F2] font-semibold">Sayed Shahloob P</span>. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[#D1D5DB] hover:bg-[#B8F83D] hover:text-[#0B0D11] transition-all font-mono"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
