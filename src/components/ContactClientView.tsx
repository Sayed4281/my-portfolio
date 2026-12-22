'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  Linkedin,
  Github,
  Instagram,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import MagneticButton from './MagneticButton';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function ContactClientView() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const [copyLabel, setCopyLabel] = useState('Copy email');
  const { personal } = PORTFOLIO_DATA;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: null, message: '' });

    if (!formRef.current) return;
    const formData = new FormData(formRef.current);

    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setFeedback({ type: 'error', message: 'Please fill out all required fields.' });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setFeedback({
          type: 'success',
          message:
            'Thank you! Your message has been sent successfully. I will get back to you within 24 hours.',
        });
        formRef.current.reset();
      } else {
        setFeedback({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Network error occurred. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pt-6 sm:pt-10 pb-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Deep Ink Direct Channels Card */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-last lg:order-first"
          >
            <div className="rounded-[1.75rem] bg-[#0B0D11] text-[#F7F6F2] p-7 sm:p-8 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8F83D]">
                  Direct Channels
                </span>
                <h2 className="font-heading font-bold text-2xl mt-1">
                  Prefer direct contact?
                </h2>
                <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1">
                  Reach out via email, phone, or WhatsApp anytime.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#B8F83D] transition-colors group"
                >
                  <Mail size={18} className="text-[#B8F83D] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-[#9CA3AF] uppercase">Email</div>
                    <div className="text-xs sm:text-sm font-semibold break-all">{personal.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#B8F83D] transition-colors group"
                >
                  <Phone size={18} className="text-[#B8F83D] shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono text-[#9CA3AF] uppercase">
                      Phone / WhatsApp
                    </div>
                    <div className="text-xs sm:text-sm font-semibold">{personal.displayPhone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
                  <MapPin size={18} className="text-[#B8F83D] shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono text-[#9CA3AF] uppercase">Location</div>
                    <div className="text-xs sm:text-sm font-semibold">{personal.location}</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button aria-live="polite" className="action btn-lime" onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(personal.email);
                    setCopyLabel('Copied ✓');
                  } catch {
                    setCopyLabel('Select the email above to copy');
                  }
                }}>{copyLabel}</button>
                <a className="action border border-white/30" href={personal.socials.whatsapp}>WhatsApp ↗</a>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3 items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B8F83D]">
                  <Clock size={14} />
                  <span>Response &lt; 24 hrs</span>
                </span>

                <div className="flex items-center gap-2">
                  {[
                    { icon: Github, href: personal.socials.github, label: 'GitHub' },
                    { icon: Linkedin, href: personal.socials.linkedin, label: 'LinkedIn' },
                    { icon: WhatsAppIcon, href: personal.socials.whatsapp, label: 'WhatsApp' },
                    { icon: Instagram, href: personal.socials.instagram, label: 'Instagram' },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:bg-[#B8F83D] hover:text-[#0B0D11] transition-all"
                      >
                        <Icon size={15} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Studio White Architectural Form */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="rounded-[1.75rem] bg-white border border-[#E2E0D8] p-5 sm:p-9 shadow-sm">
              <div className="mb-6">
                <h2 className="font-heading font-bold text-2xl text-[#0B0D11] mb-1">
                  Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  Share your project scope, timeline, or role details below.
                </p>
              </div>

              <form method="post" action="/api/contact" ref={formRef} onSubmit={handleSubmit} onInvalid={() => setFeedback({type: 'error', message: 'Check the highlighted field before sending.'})} onChange={() => feedback.type && setFeedback({type: null, message: ''})} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono font-semibold text-[#0B0D11] uppercase mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name" id="name" maxLength={100}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] focus:border-[#0B0D11] text-sm text-[#0B0D11] placeholder:text-[#6B7280] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono font-semibold text-[#0B0D11] uppercase mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email" id="email" maxLength={254}
                      required
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] focus:border-[#0B0D11] text-sm text-[#0B0D11] placeholder:text-[#6B7280] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono font-semibold text-[#0B0D11] uppercase mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject" id="subject" maxLength={160}
                    required
                    placeholder="ERP Project / Full-Stack Role / SEO Audit"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] focus:border-[#0B0D11] text-sm text-[#0B0D11] placeholder:text-[#6B7280] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-semibold text-[#0B0D11] uppercase mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    name="message" id="message" maxLength={4000}
                    rows={5}
                    required
                    placeholder="Tell me about your goals, timeline, and requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F6F2] border border-[#E2E0D8] focus:border-[#0B0D11] text-sm text-[#0B0D11] placeholder:text-[#6B7280] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div aria-live="polite">
                  {feedback.type && (
                  <motion.div
                    initial={{opacity:0,y:6}}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3.5 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm ${
                      feedback.type === 'success'
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border border-rose-200 text-rose-800'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                    )}
                    <span>{feedback.message}</span>
                  </motion.div>
                  )}
                </div>
                <div className="pt-2">
                  <MagneticButton strength={16} className="w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm btn-ink disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={15} />
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
