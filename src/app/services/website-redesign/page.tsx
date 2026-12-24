import type { Metadata } from 'next';
import WebsiteRedesignService from '@/components/pages/services/WebsiteRedesignService';
import { JsonLd } from '@/components/JsonLd';
import { serviceContent, serviceSchema, faqPageSchema, serviceBreadcrumb } from '@/lib/service-content';

const entry = serviceContent['website-redesign'];

export const metadata: Metadata = {
  title: 'Website Redesign Toronto & GTA | Zenara Designs',
  description:
    'Website redesign for Toronto and GTA businesses that keeps your search rankings: full content audit, 301 redirect mapping and a fast custom build. Fixed price.',
  keywords: ['website redesign Toronto', 'website migration GTA', 'redesign without losing SEO', 'website rebuild Markham', 'WordPress to Next.js migration'],
  alternates: { canonical: 'https://zenaradesigns.com/services/website-redesign' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Website Redesign Toronto & GTA | Zenara Designs',
    description:
      'Rebuild a slow or dated website without losing your search rankings. Full audit, redirect mapping, modern build.',
    url: 'https://zenaradesigns.com/services/website-redesign',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Redesign Toronto & GTA | Zenara Designs',
    description:
      'Website redesign for Toronto and GTA businesses that keeps your search rankings: full content audit, 301 redirect mapping and a fast custom build. Fixed price.',
  },
};

export default function WebsiteRedesignPage() {
  return (
    <>
      <JsonLd schema={serviceBreadcrumb(entry)} />
      <JsonLd schema={serviceSchema(entry)} />
      <JsonLd schema={faqPageSchema(entry.path, entry.faqs)} />
      <WebsiteRedesignService />
    </>
  );
}
