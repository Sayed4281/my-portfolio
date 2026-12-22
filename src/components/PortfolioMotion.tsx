'use client';

import { MotionConfig } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const sections = [
  'main h2', '.process li', '.hero-stats', '.career-entry',
  '#technologies li', '#technologies + section > div',
  '.contact-panel', 'footer .shell > div',
].join(',');

export default function PortfolioMotion({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(() => {
    // Animate on arrival only. The server markup stays visible without JS.
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.15) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add('arrived');
      }
    }, { threshold: 0.15 });
    document.querySelectorAll(sections).forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let active: HTMLElement | null = null;
    function reset() {
      cancelAnimationFrame(frame);
      active?.style.removeProperty('--mx');
      active?.style.removeProperty('--my');
      active = null;
    }
    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType === 'touch') return;
      const card = event.target instanceof Element
        ? event.target.closest<HTMLElement>('.portrait, .work-image') : null;
      if (active !== card) reset();
      if (!card) return;
      active = card;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', String((event.clientX - box.left) / box.width - 0.5));
        card.style.setProperty('--my', String((event.clientY - box.top) / box.height - 0.5));
      });
    }
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', reset, { passive: true });
    return () => {
      reset();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', reset);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
