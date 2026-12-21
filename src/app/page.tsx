import type { Metadata } from 'next';
import { getPackages } from '@/lib/sanity';
import HomeClient from './HomeClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Immovables Digital Space | Intelligence That Transforms Business',
  description:
    'IDS helps organisations transform operations through AI, intelligent automation, custom software, enterprise systems and digital infrastructure.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Immovables Digital Space | Intelligence That Transforms Business',
    description: 'AI, intelligent automation, custom software and digital infrastructure for businesses that want to operate better.',
    type: 'website',
  },
};

export default async function HomePage() {
  const packages = await getPackages();
  return <HomeClient packages={packages} />;
}
