import Image from 'next/image';
import Link from 'next/link';

import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import MagneticButton from './MagneticButton';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface HomeHeroClientProps {
  personal: typeof PORTFOLIO_DATA.personal;
}

export default function HomeHeroClient({ personal }: HomeHeroClientProps) {

  return (
    <section className="relative pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-12 lg:pb-14 bg-[#F7F6F2] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic Editorial Typography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B0D11] text-[#F7F6F2] text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-[#B8F83D] animate-pulse" />
                {personal.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E0D8] text-[#4B5563] text-xs font-mono">
                <MapPin size={12} className="text-[#1D4ED8]" />
                Perinthalmanna, Kerala
              </span>
            </div>

            {/* Masked Display Headline */}
            <div className="space-y-2.5">
              <div className="overflow-hidden">
                <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-heading font-black text-[#0B0D11] tracking-[-0.04em] leading-[1.02]">
                  Sayed Shahloob P<span className="text-[#1D4ED8]">.</span>
                </h1>
              </div>

              <p className="text-base sm:text-xl font-heading font-extrabold text-[#1D4ED8]">
                {personal.title}
              </p>
            </div>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#4B5563] leading-relaxed max-w-2xl">
              I build software for hotel bookings, payroll and accounting. I design the databases and APIs, build the interfaces and guide teams through release.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton strength={8}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-4 sm:px-7 py-3.5 rounded-full text-sm btn-ink group"
                >
                  <span>View Projects</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </MagneticButton>

              <a
                href={personal.resumeUrl}
                download={personal.resumeDownloadName}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-3.5 rounded-full text-sm btn-outline-ink"
              >
                <Download size={15} />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-2.5 pt-3">
              {[
                { icon: Github, href: personal.socials.github, label: 'GitHub' },
                { icon: Linkedin, href: personal.socials.linkedin, label: 'LinkedIn' },
                { icon: WhatsAppIcon, href: personal.socials.whatsapp, label: 'WhatsApp' },
                { icon: Mail, href: personal.socials.email, label: 'Email' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white border border-[#E2E0D8] flex items-center justify-center text-[#0B0D11] hover:bg-[#0B0D11] hover:text-[#F7F6F2] hover:border-[#0B0D11] transition-all active:scale-95"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Portrait */}
          <div className="lg:col-span-5 max-w-[540px] w-full mx-auto">
            <div className="relative rounded-[2rem] bg-white border border-[#E2E0D8] p-3.5 sm:p-4 shadow-[0_28px_64px_-24px_rgba(11,13,17,0.14)]">
              <div className="relative aspect-[4/4.5] rounded-[1.5rem] overflow-hidden bg-[#ECEAE3]">
                <Image fill priority sizes="(min-width: 1024px) 460px, (min-width: 640px) 540px, 90vw"
                  src={personal.photoUrl}
                  alt="Sayed Shahloob P — Full-Stack Software Developer and Technical Project Lead"
                  className="w-full h-full object-cover object-[50%_32%] scale-[1.15]"
                />
              </div>

              <div className="mt-3.5 px-2 pb-1 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                    Current Role
                  </p>
                  <p className="font-heading font-bold text-sm text-[#0B0D11]">
                    Jr. Software Engineer &bull; Hirush Global LLP
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#B8F83D] text-[#0B0D11] font-mono text-xs font-bold shrink-0">
                  Full-time
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
