'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MagneticButton from './MagneticButton';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setMobileMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        document.getElementById('menu-toggle')?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F6F2]/95 backdrop-blur-xl border-b border-[#E2E0D8] shadow-sm lg:max-w-[1180px] lg:mx-auto lg:rounded-full lg:top-3 lg:border'
          : 'bg-[#F7F6F2]/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div
        className={`max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'h-[66px] sm:h-[66px]' : 'h-[76px] sm:h-[var(--header-height)]'
        }`}
      >
        <BrandLogo />

        {/* Center Navigation Pill */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#ECEAE3]/90 border border-[#DFDDD4]">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href} aria-current={active ? 'page' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  active ? 'text-[#F7F6F2]' : 'text-[#4B5563] hover:text-[#0B0D11]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-[#0B0D11] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={PORTFOLIO_DATA.personal.resumeUrl}
            download={PORTFOLIO_DATA.personal.resumeDownloadName}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-semibold text-[#0B0D11] border border-[#D5D2C8] hover:border-[#0B0D11] bg-white/70 transition-all"
          >
            <FileText size={14} />
            <span>Resume</span>
          </a>

          <MagneticButton strength={8}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm btn-ink group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          id="menu-toggle" aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2.5 rounded-xl text-[#0B0D11] bg-white border border-[#E2E0D8] hover:border-[#0B0D11] transition-colors"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <noscript>
        <nav className="lg:hidden flex justify-evenly text-sm py-3">
          {navLinks.map(item => <Link key={item.href} href={item.href}>{item.name}</Link>)}
        </nav>
      </noscript>
      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#F7F6F2] border-b border-[#E2E0D8] shadow-xl max-h-[calc(100dvh-85px)] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-2">
              {navLinks.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={item.href} aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        active
                          ? 'bg-[#0B0D11] text-[#F7F6F2]'
                          : 'text-[#4B5563] hover:text-[#0B0D11] hover:bg-white'
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#E2E0D8] grid grid-cols-2 gap-3">
                <a
                  href={PORTFOLIO_DATA.personal.resumeUrl}
                  download={PORTFOLIO_DATA.personal.resumeDownloadName}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm btn-outline-ink"
                >
                  <FileText size={15} />
                  <span>Resume</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm btn-ink"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
