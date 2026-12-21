import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketing Budget Planner',
  description: 'Plan a digital marketing budget for your business.',
  alternates: { canonical: '/marketing-budget' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
