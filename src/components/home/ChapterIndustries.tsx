'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, HeartPulse, Building2, Hotel, Cog, Briefcase, ShoppingBag } from 'lucide-react';
import { industries, capabilities, getCaseStudy, type IndustryId } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

const icons: Record<IndustryId, React.ElementType> = {
  healthcare: HeartPulse,
  'real-estate': Building2,
  hospitality: Hotel,
  manufacturing: Cog,
  'professional-services': Briefcase,
  retail: ShoppingBag,
};

function Workflow({ steps }: { steps: string[] }) {
  const w = 760;
  const gap = w / (steps.length - 1);
  return (
    <div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none]">
      <svg
        viewBox={`-60 0 ${w + 120} 96`}
        className="min-w-[560px] w-full"
        role="img"
        aria-label={`Workflow: ${steps.join(', then ')}`}
      >
        <line x1="0" y1="34" x2={w} y2="34" stroke="rgba(127,168,255,0.25)" strokeWidth="1.5" />
        <line data-flow-line x1="0" y1="34" x2={w} y2="34" stroke="#F15924" strokeWidth="2" className="ids-flow" />
        {steps.map((s, i) => (
          <g key={s} data-flow-node transform={`translate(${i * gap}, 34)`}>
            <circle r="14" fill="#0A2540" stroke="#F15924" strokeWidth="1.5" />
            <circle r="4" fill="#F15924" />
            <text y="44" textAnchor="middle" className="fill-white/80" style={{ fontSize: 13 }}>
              {s}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function ChapterIndustries() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const industry = industries[active];
  const project = industry.projectSlug ? getCaseStudy(industry.projectSlug) : undefined;

  useGsap(
    panel,
    () => {
      const tl = gsap.timeline();
      tl.from('[data-ind-reveal]', { y: 24, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.06 });
      tl.from('[data-flow-node]', { scale: 0, transformOrigin: 'center', opacity: 0, duration: 0.5, ease: 'back.out(2)', stagger: 0.1 }, 0.1);
      tl.from('[data-flow-line]', { attr: { x2: 0 }, duration: 1, ease: 'power2.inOut' }, 0.1);
    },
    [active]
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % industries.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + industries.length) % industries.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = industries.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      ref={root}
      id="chapter-03"
      aria-labelledby="chapter-03-title"
      className="ids-section scroll-mt-16 overflow-hidden bg-[var(--ids-ink)] text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(37,99,235,0.22),transparent_55%)]" />
      <div className="ids-container relative">
        <div className="max-w-3xl">
          <p className="ids-eyebrow mb-6">Chapter 03 · Transforming industries</p>
          <KineticHeading
            id="chapter-03-title"
            text="Different Industries. One Intelligent Approach."
            accent={['Intelligent']}
            className="ids-h2"
          />
          <p className="ids-lead mt-6 text-white/70">
            Choose an industry to see its typical challenges, the systems IDS deploys and where we have done the work.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
          <div
            role="tablist"
            aria-label="Industries"
            aria-orientation="vertical"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {industries.map((ind, i) => {
              const Icon = icons[ind.id];
              const selected = i === active;
              return (
                <button
                  key={ind.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`industry-tab-${ind.id}`}
                  aria-selected={selected}
                  aria-controls="industry-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`ids-focus group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:w-full ${
                    selected
                      ? 'border-[var(--ids-orange)] bg-[var(--ids-orange)]/10 text-white'
                      : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <Icon size={18} className={`shrink-0 ${selected ? 'text-[var(--ids-orange)]' : ''}`} aria-hidden="true" />
                  <span className="whitespace-nowrap font-medium">{ind.name}</span>
                </button>
              );
            })}
          </div>

          <div
            ref={panel}
            id="industry-panel"
            role="tabpanel"
            aria-labelledby={`industry-tab-${industry.id}`}
            className="ids-glass min-h-[36rem] min-w-0 rounded-[2rem] p-6 md:p-10"
          >
            <div key={industry.id}>
              <p data-ind-reveal className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ids-blue-soft)]">
                {industry.name}
              </p>
              <h3 data-ind-reveal className="mt-3 text-2xl font-semibold tracking-tight md:text-4xl">
                {industry.tagline}
              </h3>

              <div data-ind-reveal className="mt-8">
                <Workflow steps={industry.workflow} />
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-3">
                {[
                  { title: 'The challenge', items: industry.challenges },
                  { title: 'How IDS solves it', items: industry.solutions },
                  { title: 'What changes', items: industry.outcomes },
                ].map((col) => (
                  <div key={col.title} data-ind-reveal>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">{col.title}</h4>
                    <ul className="mt-4 space-y-3">
                      {col.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-white/85">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div data-ind-reveal className="mt-10 flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Systems used</span>
                {industry.products.map((pid) => {
                  const cap = capabilities.find((c) => c.id === pid)!;
                  return (
                    <Link
                      key={pid}
                      href={cap.href}
                      className="ids-focus rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-[var(--ids-orange)] hover:text-white"
                    >
                      {cap.name}
                    </Link>
                  );
                })}
              </div>

              <div data-ind-reveal className="mt-8 border-t border-white/10 pt-8">
                {project ? (
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="ids-focus group flex flex-col gap-5 rounded-2xl sm:flex-row sm:items-center"
                  >
                    {project.image ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 sm:w-56">
                        <Image src={project.image} alt={`${project.client} website`} fill sizes="(min-width: 640px) 224px, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[var(--ids-navy)] to-[var(--ids-blue)]/40 text-3xl font-semibold sm:w-56">
                        {project.client.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </div>
                    )}
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">IDS project</p>
                      <p className="mt-2 text-xl font-semibold">{project.client}</p>
                      <p className="mt-1 max-w-md text-sm text-white/65">{project.summary}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--ids-orange)]">
                        Read the case study <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Example engagement</p>
                    <p className="mt-2 max-w-2xl text-white/80">{industry.exampleEngagement}</p>
                    <Link href="/free-audit" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--ids-orange)] hover:underline">
                      Get a free audit for your {industry.name.toLowerCase()} business <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
