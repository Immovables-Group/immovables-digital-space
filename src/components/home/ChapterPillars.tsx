'use client';

import { useEffect, useRef, useState } from 'react';
import { pillars } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

function SignalFlow({ signal, active }: { signal: string; active: boolean }) {
  const steps = signal.split('→').map((s) => s.trim());
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2" aria-label={`Flow: ${steps.join(', then ')}`}>
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-500 ${
              active ? 'border-[var(--ids-orange)] bg-[var(--ids-orange)]/10 text-[var(--ids-navy)]' : 'border-slate-200 text-slate-500'
            }`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <svg width="34" height="8" viewBox="0 0 34 8" aria-hidden="true">
              <line x1="0" y1="4" x2="34" y2="4" stroke={active ? '#F15924' : '#CBD5E1'} strokeWidth="1.5" className={active ? 'ids-flow' : ''} />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ChapterPillars() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Active pillar tracking works with or without motion.
  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>('[data-pillar]');
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('[data-pillar]').forEach((el) => {
      gsap.from(el.querySelectorAll('[data-pillar-reveal]'), {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    });
    gsap.fromTo(
      '[data-pillar-progress]',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-pillar-list]', start: 'top 60%', end: 'bottom 60%', scrub: true },
      }
    );
  });

  return (
    <section
      ref={root}
      id="chapter-02"
      aria-labelledby="chapter-02-title"
      className="ids-section relative z-10 -mt-10 scroll-mt-16 rounded-t-[2.5rem] bg-white text-[var(--ids-navy)]"
    >
      <div className="ids-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="ids-eyebrow mb-6">Chapter 02 · Why choose IDS</p>
          <KineticHeading
            id="chapter-02-title"
            text="We Don't Just Deliver Technology. We Transform How Businesses Operate."
            accent={['Transform']}
            className="ids-h2"
          />
          <p className="ids-lead mt-6 max-w-md text-slate-600">
            Four commitments shape every engagement, from a first website to an enterprise system.
          </p>

          <ol className="mt-12 hidden space-y-4 lg:block" aria-hidden="true">
            {pillars.map((p, i) => (
              <li key={p.id} className="flex items-center gap-4">
                <span
                  className={`font-mono text-sm transition-colors duration-500 ${
                    active === i ? 'text-[var(--ids-orange)]' : 'text-slate-300'
                  }`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`text-lg font-medium transition-all duration-500 ${
                    active === i ? 'translate-x-1 text-[var(--ids-navy)]' : 'text-slate-400'
                  }`}
                >
                  {p.title}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div data-pillar-list className="relative">
          <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-slate-200 md:block" aria-hidden="true">
            <div data-pillar-progress className="h-full w-full origin-top bg-[var(--ids-orange)]" />
          </div>
          {pillars.map((p, i) => (
            <article
              key={p.id}
              data-pillar
              data-index={i}
              className="relative py-10 md:pl-12 lg:min-h-[52vh] lg:py-16"
            >
              <span data-pillar-reveal className="font-mono text-sm text-[var(--ids-orange)]">
                0{i + 1} / 04
              </span>
              <h3 data-pillar-reveal className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                {p.title}
              </h3>
              <p data-pillar-reveal className="ids-lead mt-4 max-w-xl text-slate-600">
                {p.lead}
              </p>
              <ul data-pillar-reveal className="mt-6 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-slate-700">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div data-pillar-reveal>
                <SignalFlow signal={p.signal} active={active === i} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
