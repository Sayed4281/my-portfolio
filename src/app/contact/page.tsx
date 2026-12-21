import type { Metadata } from 'next';
import ContactClientView from '@/components/ContactClientView';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact & Hire — Sayed Shahloob P | Full-Stack Software Developer & Technical Project Lead',
  description:
    'Get in touch with Sayed Shahloob P for full-stack software development, backend architecture, enterprise ERP/HMS projects, or technical leadership roles.',
  openGraph: { url: '/contact', title: 'Contact — Sayed Shahloob P', images: ['/sayed.png'] },
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <section className="pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <ScrollReveal animation="fade-down">
              <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#1D4ED8] font-bold">
                Contact &amp; Hire
              </span>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.06}>
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-heading font-black text-[#0B0D11] tracking-[-0.04em] leading-[1.05]">
                Let&apos;s Build Something Remarkable<span className="text-[#1D4ED8]">.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.12}>
              <p className="text-[#4B5563] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
                Have an enterprise system, web application, or technical SEO challenge in mind? Reach out using the form below or connect directly.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ContactClientView />
    </div>
  );
}
