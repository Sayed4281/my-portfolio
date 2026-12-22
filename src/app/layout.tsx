import type { Metadata } from 'next';
import './globals.css';
import './portfolio.css';
import './motion.css';
import PortfolioMotion from '@/components/PortfolioMotion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIChatBot from '@/components/AIChatBot';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

const SITE_URL = 'https://sayedshahloobp-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Sayed Shahloob P — Full-Stack Software Developer | Technical Project Lead',
  description:
    'Full-Stack Software Developer and Technical Project Lead building scalable enterprise applications, ERP/HRMS platforms, financial management systems, and backend REST APIs.',
  keywords: [
    'Sayed Shahloob P',
    'Full-Stack Software Developer',
    'Technical Project Lead',
    'Hirush ERP',
    'Brookvalley HMS',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'TypeScript',
  ],
  authors: [{ name: 'Sayed Shahloob P', url: SITE_URL }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/sayed.png',
    shortcut: '/sayed.png',
    apple: '/sayed.png',
  },
  openGraph: {
    title: 'Sayed Shahloob P — Full-Stack Software Developer | Technical Project Lead',
    description:
      'I build scalable enterprise applications, ERP/HRMS platforms, financial management systems and business solutions.',
    url: SITE_URL,
    siteName: 'Sayed Shahloob P Portfolio',
    type: 'website',
    images: [{ url: '/sayed.png', alt: 'Sayed Shahloob P' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { personal } = PORTFOLIO_DATA;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: personal.name,
        url: SITE_URL,
        jobTitle: 'Full-Stack Software Developer & Technical Project Lead',
        email: personal.email,
        telephone: personal.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Perinthalmanna',
          addressRegion: 'Kerala',
          addressCountry: 'IN',
        },
        sameAs: [
          personal.socials.linkedin,
          personal.socials.github,
          personal.socials.instagram,
        ],
      },
      {
        '@type': 'ProfessionalService',
        name: 'Sayed Shahloob P — Software Engineering & Technical Leadership',
        url: SITE_URL,
        description: personal.bio,
        areaServed: 'Worldwide',
        provider: {
          '@type': 'Person',
          name: personal.name,
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[#F7F6F2] text-[#0B0D11] font-sans antialiased overflow-x-hidden selection:bg-[#B8F83D] selection:text-[#0B0D11]">
        <PortfolioMotion>
          <ScrollProgressBar />

          <Header />

          <main className="relative z-10 min-h-[60vh]">{children}</main>

          <Footer />
          <AIChatBot />
        </PortfolioMotion>
      </body>
    </html>
  );
}
