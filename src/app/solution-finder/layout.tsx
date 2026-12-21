import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solution Finder',
  description: 'Find the IDS solution that fits your business goals.',
  alternates: { canonical: '/solution-finder' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
