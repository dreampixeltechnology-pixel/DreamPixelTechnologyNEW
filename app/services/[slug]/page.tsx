import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceArticle, getAllServiceSlugs, getRelatedServices } from '@/lib/services-detail-data';
import ServiceArticleClient from './ServiceArticleClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate Dynamic SEO Metadata for each service article
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getServiceArticle(slug);

  if (!article) {
    return {
      title: 'Service Not Found | Dream Pixel Technology Khatima',
      description: 'The requested service or cyber cafe article could not be found.',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dreampixeltechnology.com';
  const canonicalUrl = `${siteUrl}/services/${article.slug}`;

  return {
    title: `${article.seoTitle} | Dream Pixel Technology Khatima`,
    description: article.seoDescription,
    keywords: article.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: article.publishedDate,
      authors: [article.author],
      siteName: 'Dream Pixel Technology Cyber Cafe Khatima',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.seoDescription,
    },
  };
}

// Generate static params for all available services
export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getServiceArticle(slug);

  if (!article) {
    notFound();
  }

  const relatedServices = getRelatedServices(article.serviceId, 3);

  // Structured Data Schemas
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dreampixeltechnology.com';
  const canonicalUrl = `${siteUrl}/services/${article.slug}`;

  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.titleEn,
    description: article.seoDescription,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    author: {
      '@type': 'Organization',
      name: 'Dream Pixel Technology Khatima',
      url: siteUrl,
    },
    publisher: {
      '@type': 'LocalBusiness',
      name: 'Dream Pixel Technology - Cyber Cafe & Digital Agency Khatima',
      telephone: '+917830842056',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sitarganj Road, Near Big Temple',
        addressLocality: 'Khatima',
        addressRegion: 'Uttarakhand',
        postalCode: '262308',
        addressCountry: 'IN',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const jsonLdService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: article.titleEn,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Dream Pixel Technology',
      telephone: '+917830842056',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Khatima',
        addressRegion: 'Uttarakhand',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Khatima',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      description: article.feeStructureEn,
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.questionEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${faq.answerEn} (${faq.answerHi})`,
      },
    })),
  };

  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${siteUrl}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.titleEn,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      {/* SEO JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      <ServiceArticleClient article={article} relatedServices={relatedServices} />
    </>
  );
}
