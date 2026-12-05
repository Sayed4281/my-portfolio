import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIChatBot from '@/components/AIChatBot';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import CustomCursor from '@/components/CustomCursor';

export const metadata: Metadata = {
  metadataBase: new URL('https://sayedshahloob.me'),
  title: 'Sayed Shahloob P — Software Developer | Technical Lead | SEO Analyst',
  description:
    'Enterprise ERP, HRMS, Technical SEO, Technical Lead, and Full-Stack Software Engineering Portfolio of Sayed Shahloob P.',
  keywords: [
    'Sayed Shahloob P',
    'Software Developer',
    'Technical Lead',
    'SEO Analyst',
    'Next.js',
    'React',
    'Hirush ERP',
  ],
  authors: [{ name: 'Sayed Shahloob P' }],
  icons: {
    icon: '/sayed.png',
    shortcut: '/sayed.png',
    apple: '/sayed.png',
  },
  openGraph: {
    title: 'Sayed Shahloob P — Software Developer | Technical Lead | SEO Analyst',
    description:
      'Enterprise ERP, HRMS, Technical SEO, Technical Lead, and Full-Stack Software Engineering Portfolio.',
    type: 'website',
    images: [{ url: '/sayed.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F7F6F2] text-[#0B0D11] font-sans antialiased overflow-x-hidden selection:bg-[#B8F83D] selection:text-[#0B0D11]">
        <ScrollProgressBar />
        <CustomCursor />

        <Header />

        <main className="relative z-10 min-h-screen">{children}</main>

        <Footer />
        <AIChatBot />
      </body>
    </html>
  );
}
