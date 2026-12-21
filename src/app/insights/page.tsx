import type { Metadata } from 'next';
import { getPosts } from '@/lib/sanity';
import InsightsClient from './InsightsClient';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Articles on AI, automation, digital marketing and business technology from the IDS team.',
  alternates: { canonical: '/insights' },
};


export const revalidate = 60; // Revalidate every 60 seconds

export default async function InsightsPage() {
  const posts = await getPosts();
  
  return <InsightsClient posts={posts} />;
}
