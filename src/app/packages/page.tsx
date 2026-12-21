import type { Metadata } from 'next';
import { getPackages } from '@/lib/sanity';
import PackagesClient from './PackagesClient';

export const metadata: Metadata = {
  title: 'Packages & Pricing',
  description: 'IDS packages: Starter, Growth, Professional and Enterprise, plus add-ons for AI, SEO and automation.',
  alternates: { canonical: '/packages' },
};


export const revalidate = 60;

export default async function PackagesPage() {
  const packages = await getPackages();
  
  return <PackagesClient packages={packages} />;
}
