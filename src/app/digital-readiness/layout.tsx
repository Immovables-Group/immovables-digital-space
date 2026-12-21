import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Readiness Check',
  description: 'Check how ready your business is for AI and automation in a few questions.',
  alternates: { canonical: '/digital-readiness' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
