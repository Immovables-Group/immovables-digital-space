'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import NetworkCanvas, { type Hub } from '@/components/ids/NetworkCanvas';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

const hubs: Hub[] = [
  { label: 'AI Agents', x: 0.42, y: 0.26 },
  { label: 'Automation', x: 0.8, y: 0.2 },
  { label: 'ERP & CRM', x: 0.6, y: 0.5 },
  { label: 'Analytics', x: 0.9, y: 0.56 },
  { label: 'Custom Software', x: 0.38, y: 0.74 },
  { label: 'Web & Visibility', x: 0.76, y: 0.82 },
];

const indicators = [
  { system: 'AI Agent', event: 'Qualifying a new enquiry', x: '30%', y: '14%' },
  { system: 'Workflow', event: 'Follow-up sent automatically', x: '62%', y: '33%' },
  { system: 'Dashboard', event: 'Weekly report ready', x: '56%', y: '66%' },
];

interface ChapterHeroProps {
  subtitle?: string;
}

export default function ChapterHero({ subtitle }: ChapterHeroProps) {
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ isDesktop }) => {
    // Slow cinematic zoom on the background.
    gsap.fromTo('[data-hero-bg]', { scale: 1.14 }, { scale: 1, duration: 14, ease: 'power1.out' });

    gsap.from('[data-hero-fade]', { y: 28, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12, delay: 0.9 });

    if (isDesktop) {
      gsap.from('[data-hero-indicator]', { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.25, delay: 2.2 });
      gsap.utils.toArray<HTMLElement>('[data-hero-indicator]').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3.5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3 });
      });
    }

    // Cinematic hand-off into Chapter 02.
    gsap.to('[data-hero-content]', {
      yPercent: -18,
      opacity: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.to('[data-hero-network]', {
      scale: 1.12,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section
      ref={root}
      aria-labelledby="chapter-01-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[var(--ids-ink)] pt-24 pb-20 text-white"
    >
      {/* Background */}
      <div data-hero-bg className="absolute inset-0 -z-20 origin-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(37,99,235,0.28),transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(241,89,36,0.16),transparent_55%)]" />
        <div className="ids-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {/* Network visualisation */}
      <div
        data-hero-network
        className="absolute inset-0 -z-10 opacity-45 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[62%] lg:opacity-100"
      >
        <NetworkCanvas hubs={hubs} />
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          {hubs.map((hub) => (
            <span
              key={hub.label}
              className="absolute -translate-x-1/2 translate-y-5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-white/70"
              style={{ left: `${hub.x * 100}%`, top: `${hub.y * 100}%` }}
            >
              {hub.label}
            </span>
          ))}
          {indicators.map((item) => (
            <div
              key={item.system}
              data-hero-indicator
              className="ids-glass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm shadow-2xl"
              style={{ left: item.x, top: item.y }}
            >
              <span className="ids-live-dot h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ids-blue-soft)]">{item.system}</span>
              <span className="text-white/85">{item.event}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ids-container">
        <div data-hero-content className="max-w-3xl lg:max-w-[50%] xl:max-w-[46rem]">
          <p className="ids-eyebrow mb-8" data-hero-fade>
            Chapter 01 · The intelligent business era
          </p>
          <KineticHeading
            as="h1"
            id="chapter-01-title"
            immediate
            delay={0.2}
            text="Your Business Deserves More Than Digital Tools. It Deserves Intelligence."
            accent={['Intelligence']}
            className="ids-display text-[clamp(2.4rem,4.7vw,4.3rem)]"
          />
          <p data-hero-fade className="ids-lead mt-8 max-w-xl text-white/75">
            {subtitle ||
              'IDS connects AI, intelligent automation, custom software and digital infrastructure into systems that help your business run better every day.'}
          </p>
          <div data-hero-fade className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/free-audit" className="ids-btn ids-btn-primary">
              Transform Your Business <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="#chapter-04" className="ids-btn ids-btn-ghost">
              Explore What We Build
            </Link>
          </div>
          <p data-hero-fade className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            Intelligence that transforms business.
          </p>
        </div>
      </div>

      <a
        href="#chapter-02"
        className="ids-focus absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white md:flex"
      >
        Scroll <ArrowDown size={14} aria-hidden="true" />
      </a>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--ids-ink)]" />
    </section>
  );
}
