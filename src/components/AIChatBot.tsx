'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageSquare, ChevronRight } from 'lucide-react';

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hi! I can share quick answers about Sayed’s work, skills and experience.",
    },
  ]);
  useEffect(() => {
    if (!isOpen) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [isOpen]);
  const [pending, setPending] = useState(0);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
  }, [messages, isOpen]);

  const quickResponses: Record<string, string> = {
    skills:
      'Sayed specializes in Backend & API engineering (Node.js, Express.js, PostgreSQL, Prisma, Supabase, RBAC), Frontend (React, Next.js, TypeScript, Tailwind CSS), Cloud (AWS, Docker, Vercel, Cloudflare), and Technical SEO. View the full breakdown on /about.',
    experience:
      'Sayed is Jr. Software Engineer (Technical Project Leadership) at Hirush Global LLP (Nov 2025 – Present), Part-time Software Developer at Pro26 LLP (May 2025 – Present), and previously SEO Analyst at Hirush Global LLP and Application Manager at EduTalim International. See /about#experience.',
    projects:
      'Key projects include Hirush ERP, Hirush Global Company Finance Tracker (PWA), Brookvalley HMS, HRMS & Payroll Attendance PWA, and Video Editor Showcase. Explore them on /projects.',
    contact:
      'Reach Sayed at sayedshahloobpofficial@gmail.com, +91 9567220971 (Call/WhatsApp), or via the /contact page.',
    education:
      'Sayed holds a B.Tech in Computer Science & Engineering (CGPA 8.08/10) from MEA Engineering College and published research at IEEE ICETI4T 2025.',
    cv: "You can download Sayed's latest 2-page ATS CV directly using the 'Resume' button in the top navigation bar or 'Download CV' on the Home and About pages.",
    default:
      'Got it! Ask me about Sayed’s projects, experience, backend & full-stack skills, education, or contact details.',
  };

  const sendQuery = (queryText: string) => {
    if (!queryText.trim()) return;
    setMessages((prev) => [...prev, { type: 'user', text: queryText }]);

    const lower = queryText.toLowerCase();
    let response = quickResponses.default;
    if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack')) {
      response = quickResponses.skills;
    } else if (lower.includes('experience') || lower.includes('work') || lower.includes('job')) {
      response = quickResponses.experience;
    } else if (lower.includes('project') || lower.includes('erp') || lower.includes('hirush')) {
      response = quickResponses.projects;
    } else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone')) {
      response = quickResponses.contact;
    } else if (lower.includes('education') || lower.includes('degree')) {
      response = quickResponses.education;
    } else if (lower.includes('cv') || lower.includes('resume')) {
      response = quickResponses.cv;
    }

    setPending(n => n + 1);
    setTimeout(() => {
      setPending(n => n - 1);
      setMessages((prev) => [...prev, { type: 'bot', text: response }]);
    }, 260);
    setInput('');
  };

  const suggestionChips = [

    'Technical Stack',
    'Work Experience',
    'Contact Information',

  ];

  return (
    <>
      <motion.button
        aria-controls="quick-answers" onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-[#0B0D11] text-[#F7F6F2] shadow-[0_12px_32px_rgba(11,13,17,0.28)] border border-white/15 flex items-center justify-center hover:bg-[#1D4ED8] transition-colors"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', delay: 0.8 }}
        aria-expanded={isOpen} aria-label="Toggle Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
            >
              <MessageSquare size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="quick-answers" initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 410, damping: 34 }}
            className="fixed bottom-24 right-4 sm:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[375px] rounded-2xl bg-white border border-[#E2E0D8] shadow-[0_24px_60px_rgba(11,13,17,0.18)] overflow-hidden flex flex-col max-h-[min(500px,calc(100dvh-7rem))]"
          >
            <div className="px-4 py-3.5 bg-[#0B0D11] text-[#F7F6F2] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#B8F83D] text-[#0B0D11] flex items-center justify-center">
                  <Image src="/sayed.png" width={32} height={32} className="rounded-lg" alt=""/>
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold">Sayed&apos;s Assistant</h4>
                  <p className="text-[11px] font-mono text-[#B8F83D]">Quick answers</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-[#F7F6F2]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-message flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                      msg.type === 'user'
                        ? 'bg-[#0B0D11] text-[#F7F6F2] rounded-br-sm'
                        : 'bg-white border border-[#E2E0D8] text-[#0B0D11] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {pending > 0 && <div className="typing" role="status">
                <span className="sr-only">Preparing reply</span><i/><i/><i/>
              </div>}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-3 py-2 bg-white border-t border-[#E2E0D8] flex flex-wrap gap-2 max-h-28 overflow-y-auto">
              <Link href="/projects" onClick={() => setIsOpen(false)} className="shrink-0 text-xs font-semibold text-blue-700 self-center">Projects ↗</Link>
                <a href={PORTFOLIO_DATA.personal.resumeUrl} download className="shrink-0 text-xs font-semibold text-blue-700 self-center">Download CV ↓</a>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="shrink-0 text-xs font-semibold text-blue-700 self-center">Contact ↗</Link>
                <a className="text-xs font-semibold text-blue-700 self-center" href={PORTFOLIO_DATA.personal.socials.whatsapp}>WhatsApp ↗</a>
                {suggestionChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendQuery(chip)}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7F6F2] hover:bg-[#0B0D11] border border-[#E2E0D8] text-[11px] font-mono text-[#0B0D11] hover:text-[#F7F6F2] transition-colors"
                >
                  <span>{chip}</span>
                  <ChevronRight size={10} />
                </button>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-[#E2E0D8] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendQuery(input);
                  }
                }}
                aria-label="Ask a question" placeholder="Ask about projects, stack, or hire..."
                className="flex-1 bg-[#F7F6F2] border border-[#E2E0D8] focus:border-[#0B0D11] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#0B0D11] placeholder:text-[#6B7280] focus:outline-none"
              />
              <button
                onClick={() => sendQuery(input)}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#0B0D11] text-[#F7F6F2] hover:bg-[#1D4ED8] transition-colors shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatBot;
