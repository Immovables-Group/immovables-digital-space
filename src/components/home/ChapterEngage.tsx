'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ArrowUpRight } from 'lucide-react';
import { engagements, auditChallenges } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

export interface PackageLike {
  name?: string;
  price?: string;
  period?: string;
}

export default function ChapterEngage({ packages = [] }: { packages?: PackageLike[] }) {
  const root = useRef<HTMLElement>(null);
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>([]);

  const priceFor = (pkgName: string, fallback: string, fallbackPeriod: string) => {
    const match = packages.find((p) => p.name?.toLowerCase() === pkgName.toLowerCase());
    return { price: match?.price || fallback, period: match?.period || fallbackPeriod };
  };

  const toggle = (c: string) => setPicked((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const startAudit = () => {
    const q = picked.length ? `?challenges=${encodeURIComponent(picked.join('|'))}` : '';
    router.push(`/free-audit${q}#audit-form`);
  };

  useGsap(root, () => {
    gsap.from('[data-engage-card]', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: '[data-engage-grid]', start: 'top 80%', once: true },
    });
    gsap.from('[data-audit-panel]', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '[data-audit-panel]', start: 'top 85%', once: true },
    });
  });

  return (
    <section
      ref={root}
      id="chapter-06"
      aria-labelledby="chapter-06-title"
      className="ids-section scroll-mt-16 bg-[var(--ids-mist)] text-[var(--ids-navy)]"
    >
      <div className="ids-container">
        <div className="max-w-3xl">
          <p className="ids-eyebrow mb-6">Chapter 06 · Work with IDS</p>
          <KineticHeading
            id="chapter-06-title"
            text="The Right Technology Starts With Understanding Your Business."
            accent={['Understanding']}
            className="ids-h2"
          />
          <p className="ids-lead mt-6 text-slate-600">
            Four ways to engage, each mapped to an approved IDS package. Not sure which fits? Start with a free digital audit.
          </p>
        </div>

        <div data-engage-grid className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {engagements.map((e) => {
            const { price, period } = priceFor(e.packageName, e.fallbackPrice, e.period);
            return (
              <div key={e.id} data-engage-card className="flex">
              <article
                className={`relative flex w-full flex-col rounded-[1.75rem] p-7 transition-transform duration-500 hover:-translate-y-1 ${
                  e.highlight ? 'bg-[var(--ids-navy)] text-white shadow-2xl' : 'bg-white shadow-[0_20px_50px_-30px_rgba(10,37,64,0.35)]'
                }`}
              >
                {e.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-[var(--ids-orange)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                    Most chosen
                  </span>
                )}
                <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${e.highlight ? 'text-[var(--ids-blue-soft)]' : 'text-slate-500'}`}>
                  {e.packageName} package
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{e.name}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${e.highlight ? 'text-white/70' : 'text-slate-600'}`}>{e.forWho}</p>
                <p className="mt-6">
                  <span className="text-4xl font-semibold tracking-tight">{price}</span>
                  <span className={`ml-2 text-sm ${e.highlight ? 'text-white/60' : 'text-slate-500'}`}>{period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {e.includes.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-[var(--ids-orange)]" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={e.packageName === 'Enterprise' ? '/contact?intent=enterprise' : '/packages'}
                  className={`mt-8 inline-flex items-center gap-1.5 text-sm font-semibold ${
                    e.highlight ? 'text-white hover:text-[var(--ids-orange)]' : 'text-[var(--ids-navy)] hover:text-[var(--ids-orange)]'
                  }`}
                >
                  {e.packageName === 'Enterprise' ? 'Talk to us about enterprise' : 'See full package details'} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-sm text-slate-500">
          Add-ons such as AI WhatsApp bots, extra pages and monthly SEO are listed on the{' '}
          <Link href="/packages" className="underline hover:text-[var(--ids-orange)]">packages page</Link>.
        </p>

        <div data-audit-panel className="mt-20 overflow-hidden rounded-[2rem] bg-[var(--ids-ink)] text-white">
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ids-orange)]">Free digital audit</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Find out where intelligence will pay off first.</h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Tell us what is slowing your business down. We review your website, visibility, customer journey and operations, then send a practical report with where to start.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-white/80">
                {['Website and SEO health check', 'Customer response and lead journey review', 'Automation and AI opportunities', 'Prioritised, practical recommendations'].map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-[var(--ids-orange)]" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <fieldset>
                <legend className="text-lg font-semibold">What would you most like to fix?</legend>
                <p className="mt-1 text-sm text-white/60">Choose any that apply. We will carry them into your audit request.</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {auditChallenges.map((c) => {
                    const on = picked.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(c)}
                        className={`ids-focus rounded-full border px-4 py-2.5 text-sm transition-colors ${
                          on ? 'border-[var(--ids-orange)] bg-[var(--ids-orange)] text-white' : 'border-white/20 text-white/80 hover:border-white/50'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={startAudit} className="ids-btn ids-btn-primary">
                  Request my free audit <ArrowRight size={18} aria-hidden="true" />
                </button>
                <Link href="/digital-maturity" className="text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
                  Or take the digital maturity assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
