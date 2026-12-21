import type { Metadata } from 'next';
import { getFreeAuditPage, getSiteSettings } from '@/lib/sanity';
import FreeAuditClient from './FreeAuditClient';

export const metadata: Metadata = {
  title: 'Free Digital Audit',
  description: 'Request a free IDS digital audit: website, visibility, customer journey and automation opportunities, with practical next steps.',
  alternates: { canonical: '/free-audit' },
};


export const revalidate = 60;

export default async function FreeAuditPage() {
  const [pageData, siteSettings] = await Promise.all([
    getFreeAuditPage(),
    getSiteSettings()
  ]);

  return <FreeAuditClient pageData={pageData} siteSettings={siteSettings} />;
}
