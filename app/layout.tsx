import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/language-context';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Dream Pixel Technology | Cyber Cafe & Digital Services Khatima',
  description: 'Official website of Dream Pixel Technology - Fast & Trusted Cyber Cafe, Govt E-Governance Services, Web Development, and Digital Marketing in Khatima, Uttarakhand.',
  keywords: [
    'Dream Pixel Technology',
    'Cyber Cafe Khatima',
    'PAN Card Khatima',
    'Birth Certificate Khatima',
    'Website Development Khatima',
    'Digital Marketing Khatima',
    'Khasra Khatauni Khatima',
    'Melaghat Road Kanjabag Cyber Cafe'
  ],
  openGraph: {
    title: 'Dream Pixel Technology - Fast & Trusted Cyber Cafe in Khatima',
    description: 'All Cyber Cafe, Citizen Certificates, Online Forms, Web Development & Social Media Marketing with 100% Home Service & Online Payment.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${fontSans.variable}`}>
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased flex flex-col selection:bg-orange-500 selection:text-white" suppressHydrationWarning>
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </LanguageProvider>
      </body>
    </html>
  );
}
