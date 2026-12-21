import type { Metadata } from 'next';
import { getTeamMembers } from '@/lib/sanity';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About IDS',
  description: 'Immovables Digital Space is an AI-first technology partner helping organisations transform operations with intelligent systems.',
  alternates: { canonical: '/about' },
};


export const revalidate = 60;

export default async function AboutPage() {
  const teamMembers = await getTeamMembers();
  
  return <AboutClient teamMembers={teamMembers} />;
}
