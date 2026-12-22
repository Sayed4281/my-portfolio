import type { Metadata } from 'next';
import ContactClientView from '@/components/ContactClientView';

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
  return <>
    <div className="shell pt-9 sm:pt-14">
      <p className="eyebrow">Contact</p>
      <h1 className="display">Let’s work together<span className="text-blue-700">.</span></h1>
      <p className="mt-4 text-stone-600">Have a project in mind or a role to discuss? I’d love to hear from you.</p>
    </div>
    <ContactClientView/>
  </>;
}
