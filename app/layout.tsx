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
  metadataBase: new URL('https://dreampixeltechnology.com'),
  title: {
    default: 'Dream Pixel Technology | Top Cyber Cafe & Digital Citizen Services in Khatima',
    template: '%s | Dream Pixel Technology Khatima',
  },
  description: 'Dream Pixel Technology - Premier Cyber Cafe, CSC Digital Seva, Govt E-Governance Certificates, Web Development, Fast Online Form Filling, and 100% Free In-Browser PDF & Photo Tools in Khatima, Uttarakhand.',
  keywords: [
    'Dream Pixel Technology',
    'Cyber Cafe Khatima',
    'CSC Digital Seva Kendra Khatima',
    'PAN Card Apply Online Khatima',
    'Income Certificate eDistrict Uttarakhand Khatima',
    'Domicile Mool Niwas Certificate Khatima',
    'Parivar Register Nakal Khatima',
    'Birth Death Certificate Khatima',
    'Khasra Khatauni Bhulekh Uttarakhand Khatima',
    'Aadhaar PVC Card Print Khatima',
    'Govt Exam Online Form Filling Khatima',
    'Free Online PDF Merger India',
    'Exam Photo 20KB Resizer Online',
    'Signature Resize 10KB 20KB',
    'UPI QR Code Generator Free',
    'Passport Photo Sheet Maker Free',
    'Website Development Khatima',
    'Digital Marketing Social Media Ads Khatima',
    'Melaghat Road Near Kanjabag Cyber Cafe'
  ],
  authors: [{ name: 'Dream Pixel Technology' }],
  creator: 'Dream Pixel Technology',
  publisher: 'Dream Pixel Technology',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://dreampixeltechnology.com',
  },
  openGraph: {
    title: 'Dream Pixel Technology | Fast & Trusted Cyber Cafe in Khatima',
    description: 'All Cyber Cafe, Citizen Certificates, Online Forms, Web Development & Social Media Marketing with 100% Home Service, Online Payment & Free In-Browser PDF Tools.',
    url: 'https://dreampixeltechnology.com',
    siteName: 'Dream Pixel Technology',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dream Pixel Technology | Top Cyber Cafe & Digital Services Khatima',
    description: 'Fast government forms, citizen certificates, website design, digital marketing & free online PDF tools in Khatima, Uttarakhand.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'IN-UT',
    'geo.placename': 'Khatima, Udham Singh Nagar, Uttarakhand',
    'geo.position': '28.9220;79.9723',
    'ICBM': '28.9220, 79.9723',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Dream Pixel Technology',
  image: 'https://dreampixeltechnology.com/og-image.jpg',
  telephone: '+919412901832',
  email: 'dreampixeltechnology@gmail.com',
  url: 'https://dreampixeltechnology.com',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Melaghat Road, Near Kanjabag Police Chowki',
    addressLocality: 'Khatima',
    addressRegion: 'Uttarakhand',
    postalCode: '262308',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 28.9220,
    longitude: 79.9723,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '08:00',
      closes: '20:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '520',
    bestRating: '5',
    worstRating: '1',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Cyber Cafe & Citizen Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Online Government & Citizen Certificates (eDistrict Uttarakhand, PAN, Aadhaar PVC, Domicile, Income)',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Online Job Form & Competitive Exam Application Filling',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website Design & Software Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Digital Marketing, Meta Ads & Google Business Profile Setup',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Free In-Browser PDF & Photo Utility Tools Suite',
        },
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${fontSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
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
