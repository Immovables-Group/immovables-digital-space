import type { Metadata } from 'next';
import { getContactPage, getSiteSettings, getFaqs } from '@/lib/sanity';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact IDS',
  description: 'Book a strategy session or contact the IDS team about AI, automation, enterprise software and digital transformation.',
  alternates: { canonical: '/contact' },
};


export const revalidate = 60;

export default async function ContactPage() {
  const [pageData, siteSettings, faqs] = await Promise.all([
    getContactPage(),
    getSiteSettings(),
    getFaqs(),
  ]);

  return (
    <ContactClient 
      pageData={pageData} 
      siteSettings={siteSettings}
      faqs={faqs}
    />
  );
}
