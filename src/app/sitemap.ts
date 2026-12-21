import type { MetadataRoute } from 'next';
import { caseStudies, serviceDetails } from '@/lib/ids/content';
import { siteUrl } from '@/lib/ids/site';

const routes = [
  '',
  '/about',
  '/services',
  '/ai-solutions',
  '/industries',
  '/portfolio',
  '/packages',
  '/insights',
  '/free-audit',
  '/contact',
  '/digital-maturity',
  '/digital-readiness',
  '/solution-finder',
  '/roi-calculator',
  '/marketing-budget',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: `${siteUrl}${r}`, lastModified: now, priority: r === '' ? 1 : 0.8 })),
    ...serviceDetails.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: now, priority: 0.7 })),
    ...caseStudies.map((c) => ({ url: `${siteUrl}/portfolio/${c.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
