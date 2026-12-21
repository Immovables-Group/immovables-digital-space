import type { Metadata } from 'next';
import { getIndustriesPage, getIndustries } from '@/lib/sanity';
import IndustriesClient from './IndustriesClient';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'How IDS applies AI, automation and custom software across real estate, retail, hospitality, healthcare, manufacturing and professional services.',
  alternates: { canonical: '/industries' },
};


export const revalidate = 60;

export default async function IndustriesPage() {
  const [pageData, industries] = await Promise.all([
    getIndustriesPage(),
    getIndustries()
  ]);

  return <IndustriesClient pageData={pageData} industries={industries} />;
}
