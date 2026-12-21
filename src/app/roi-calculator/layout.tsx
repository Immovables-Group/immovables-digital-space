import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ROI Calculator',
  description: 'Estimate the return on investment of digital and automation projects.',
  alternates: { canonical: '/roi-calculator' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
