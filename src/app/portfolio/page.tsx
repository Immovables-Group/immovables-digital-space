import type { Metadata } from 'next';
import { getProjects } from '@/lib/sanity';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Work & Case Studies',
  description: 'Real IDS projects and case studies: the challenge, the system deployed and the technology behind it.',
  alternates: { canonical: '/portfolio' },
};


export const revalidate = 60;

export default async function PortfolioPage() {
  const projects = await getProjects();
  
  return <PortfolioClient projects={projects} />;
}
