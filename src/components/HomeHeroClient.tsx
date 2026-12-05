'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDown,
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

const ROLES = [
  'Full Stack Developer',
  'Technical Project Lead',
  'Enterprise ERP Architect',
  'Technical SEO Analyst',
];

export default function HomeHeroClient({ personal }: HomeHeroClientProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const innerImgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24 bg-[#F7F6F2] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic Editorial Typography */}
          <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B0D11] text-[#F7F6F2] text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-[#B8F83D] animate-pulse" />
                {personal.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E0D8] text-[#4B5563] text-xs font-mono">
                <MapPin size={12} className="text-[#1D4ED8]" />
                Kerala, India
              </span>
            </motion.div>

            {/* Masked Display Headline */}
            <div className="space-y-2">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl sm:text-6xl lg:text-[68px] font-heading font-black text-[#0B0D11] tracking-[-0.04em] leading-[1.02]"
                >
                  Sayed Shahloob P<span className="text-[#1D4ED8]">.</span>
                </motion.h1>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="flex flex-wrap items-center gap-2.5 pt-2"
              >
                <span className="text-base sm:text-xl font-medium text-[#4B5563]">
                  Engineering products as a
                </span>
                <div className="relative h-8 sm:h-9 flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIndex]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="text-base sm:text-xl font-heading font-extrabold text-[#1D4ED8]"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="text-sm sm:text-base lg:text-[17px] text-[#4B5563] leading-relaxed max-w-2xl"
            >
              {personal.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton strength={20}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm btn-ink group"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </MagneticButton>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm btn-outline-ink"
              >
                <Download size={15} />
                <span>Download CV</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1 px-3 py-3 text-sm font-semibold text-[#0B0D11] hover:text-[#1D4ED8] transition-colors underline underline-offset-4 decoration-[#D5D2C8] hover:decoration-[#1D4ED8]"
              >
                Let&apos;s Talk
              </Link>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex items-center gap-2.5 pt-3"
            >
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
            </motion.div>
          </motion.div>

          {/* Right Column: Scroll-Parallax Portrait Frame */}
          <motion.div
            style={{ y: imageY, scale: cardScale }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[2rem] bg-white border border-[#E2E0D8] p-3.5 sm:p-4 shadow-[0_28px_64px_-24px_rgba(11,13,17,0.14)]">
              <div className="relative aspect-[4/4.5] rounded-[1.5rem] overflow-hidden bg-[#ECEAE3]">
                <motion.img
                  style={{ scale: innerImgScale }}
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-3.5 px-2 pb-1 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                    Current Role
                  </p>
                  <p className="font-heading font-bold text-sm text-[#0B0D11]">
                    Jr. Software Engineer &bull; Hirush Global
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#B8F83D] text-[#0B0D11] font-mono text-xs font-bold shrink-0">
                  98+ SEO
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="hidden sm:flex items-center gap-2 pt-10 text-xs font-mono text-[#6B7280]"
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 rounded-full border border-[#D5D2C8] flex items-center justify-center text-[#0B0D11]"
          >
            <ArrowDown size={12} />
          </motion.span>
          <span>Scroll to explore selected work</span>
        </motion.div>
      </div>
    </section>
  );
}
