'use client';

import { useEffect } from 'react';
import WelcomeBackBanner from '@/components/WelcomeBackBanner';
import { initVisitorProfile, trackPageVisit } from '@/lib/personalization';
import ChapterHero from '@/components/home/ChapterHero';
import ChapterPillars from '@/components/home/ChapterPillars';
import ChapterIndustries from '@/components/home/ChapterIndustries';
import ChapterEngine from '@/components/home/ChapterEngine';
import ChapterProjects from '@/components/home/ChapterProjects';
import ChapterEngage, { type PackageLike } from '@/components/home/ChapterEngage';
import ChapterFinal from '@/components/home/ChapterFinal';

interface HomeClientProps {
  /** Approved package prices from Sanity; Chapter 06 falls back to /packages values. */
  packages: PackageLike[] | null;
}

/**
 * Homepage: seven connected chapters.
 * 01 The intelligent business era · 02 Why choose IDS · 03 Transforming industries
 * 04 Intelligent business systems · 05 Real projects · 06 Work with IDS · 07 Let's transform your business
 */
export default function HomeClient({ packages }: HomeClientProps) {
  useEffect(() => {
    initVisitorProfile();
    trackPageVisit('/');
  }, []);

  return (
    <div className="overflow-x-clip bg-[var(--ids-ink)]">
      <WelcomeBackBanner />
      <ChapterHero />
      <ChapterPillars />
      <ChapterIndustries />
      <ChapterEngine />
      <ChapterProjects />
      <ChapterEngage packages={packages || []} />
      <ChapterFinal />
    </div>
  );
}
