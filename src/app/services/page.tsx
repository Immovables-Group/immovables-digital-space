import type { Metadata } from 'next';
import { getServicesPage, getServices } from '@/lib/sanity';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Website development, branding, digital marketing, SEO, AI automation and business software from IDS.',
  alternates: { canonical: '/services' },
};


export const revalidate = 60;

export default async function ServicesPage() {
  const [pageData, services] = await Promise.all([
    getServicesPage(),
    getServices()
  ]);

  return <ServicesClient pageData={pageData} services={services} />;
}
