import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS_DATA, getToolById, getAllToolIds } from '@/lib/tools-data';
import ToolDetailClient from './ToolDetailClient';

interface Props {
  params: Promise<{
    toolId: string;
  }>;
}

export async function generateStaticParams() {
  const ids = getAllToolIds();
  return ids.map((toolId) => ({ toolId }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { toolId } = await params;
  const tool = getToolById(toolId);

  if (!tool) {
    return {
      title: 'Free Online Tool Not Found | Dream Pixel Technology Khatima',
      description: 'The requested tool was not found.',
    };
  }

  const siteUrl = 'https://dreampixeltechnology.in';
  const canonicalUrl = `${siteUrl}/tools/${tool.id}`;

  return {
    title: `${tool.nameEn} — Free Online Tool | Dream Pixel Khatima`,
    description: tool.seoDescription,
    keywords: tool.keywords.join(', '),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${tool.nameEn} — Free Browser Tool | Dream Pixel`,
      description: tool.seoDescription,
      url: canonicalUrl,
      siteName: 'Dream Pixel Technology Khatima',
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.nameEn} — Free Browser Tool`,
      description: tool.shortDescEn,
    },
  };
}

export default async function ToolDetailPage({ params }: Props) {
  const { toolId } = await params;
  const tool = getToolById(toolId);

  if (!tool) {
    notFound();
  }

  // Generate Structured Data (JSON-LD)
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.nameEn,
    alternateName: tool.nameHi,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All Modern Web Browsers',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    description: tool.seoDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Dream Pixel Technology',
      telephone: '+919412901832',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Melaghat Road, Kanjabag',
        addressLocality: 'Khatima',
        addressRegion: 'Uttarakhand',
        postalCode: '262308',
        addressCountry: 'IN',
      },
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to use ${tool.nameEn} online`,
    description: tool.shortDescEn,
    step: tool.steps.map((step) => ({
      '@type': 'HowToStep',
      position: step.stepNumber,
      name: step.titleEn,
      text: step.descriptionEn,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.questionEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerEn,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://dreampixeltechnology.in/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Free Tools',
        item: 'https://dreampixeltechnology.in/tools',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.nameEn,
        item: `https://dreampixeltechnology.in/tools/${tool.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ToolDetailClient tool={tool} />
    </>
  );
}
