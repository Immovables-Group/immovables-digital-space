'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { caseStudies } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

export function BrowserFrame({ src, alt, url, priority = false }: { src: string; alt: string; url?: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_40px_80px_-30px_rgba(10,37,64,0.45)]">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        {url && <span className="ml-3 truncate rounded-md bg-white px-3 py-1 font-mono text-[11px] text-slate-500">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>}
      </div>
      <div className="relative aspect-[1470/840] overflow-hidden">
        <Image
          data-parallax-img
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 680px, 100vw"
          className="scale-[1.08] object-cover object-top"
        />
      </div>
    </div>
  );
}

export default function ChapterProjects() {
  const root = useRef<HTMLElement>(null);
  const withImages = caseStudies.filter((c) => c.image);
  const featured = caseStudies.find((c) => c.slug === 'premium-properties');

  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('[data-case]').forEach((el) => {
      const img = el.querySelector('[data-parallax-img]');
      const frame = el.querySelector('[data-case-frame]');
      gsap.from(frame, {
        clipPath: 'inset(12% 8% 12% 8% round 24px)',
        opacity: 0.4,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
      if (img) {
        gsap.fromTo(img, { yPercent: -4 }, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
      gsap.from(el.querySelectorAll('[data-case-reveal]'), {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      });
    });
  });

  return (
    <section
      ref={root}
      id="chapter-05"
      aria-labelledby="chapter-05-title"
      className="ids-section relative z-10 -mt-10 scroll-mt-16 rounded-t-[2.5rem] bg-white text-[var(--ids-navy)]"
    >
      <div className="ids-container">
        <div className="max-w-3xl">
          <p className="ids-eyebrow mb-6">Chapter 05 · Real projects. Real transformation.</p>
          <KineticHeading
            id="chapter-05-title"
            text="Technology Is Only Valuable When It Changes Something."
            accent={['Changes', 'Something.']}
            className="ids-h2"
          />
          <p className="ids-lead mt-6 text-slate-600">
            Live systems IDS has designed and deployed. Each case study shows the challenge, what we built and the technology behind it. Outcome figures are published only once they are measured and confirmed.
          </p>
        </div>

        <div className="mt-20 space-y-28 lg:space-y-36">
          {withImages.map((cs, i) => (
            <article
              key={cs.slug}
              data-case
              className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div data-case-frame className="lg:col-span-7">
                <Link href={`/portfolio/${cs.slug}`} className="ids-focus block rounded-2xl" aria-label={`${cs.client} case study`}>
                  <BrowserFrame src={cs.image!} alt={`${cs.client} website built by IDS`} url={cs.liveUrl} />
                </Link>
              </div>
              <div className="lg:col-span-5">
                <p data-case-reveal className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ids-orange)]">
                  {cs.industry}
                </p>
                <h3 data-case-reveal className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  {cs.client}
                </h3>
                <p data-case-reveal className="mt-4 leading-relaxed text-slate-600">
                  <span className="font-semibold text-[var(--ids-navy)]">Challenge. </span>
                  {cs.challenge}
                </p>
                <ul data-case-reveal className="mt-5 space-y-2">
                  {cs.solution.slice(0, 3).map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div data-case-reveal className="mt-6 flex flex-wrap gap-2">
                  {cs.technology.map((t) => (
                    <span key={t} className="rounded-full bg-[var(--ids-mist)] px-3 py-1 font-mono text-[11px] text-slate-600">
                      {t}
                    </span>
                  ))}
                </div>
                <div data-case-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={`/portfolio/${cs.slug}`} className="ids-btn ids-btn-dark">
                    Read case study <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  {cs.liveUrl && (
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[var(--ids-orange)]"
                    >
                      Visit live site <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {featured && (
          <article data-case className="mt-28 overflow-hidden rounded-[2rem] bg-[var(--ids-navy)] text-white">
            <div data-case-frame className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
              <div>
                <p data-case-reveal className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ids-orange)]">
                  Featured case study · {featured.industry}
                </p>
                <h3 data-case-reveal className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  {featured.client}: digital visibility and lead management
                </h3>
                <p data-case-reveal className="mt-4 max-w-2xl leading-relaxed text-white/75">{featured.challenge}</p>
                <ul data-case-reveal className="mt-6 grid gap-2 sm:grid-cols-2">
                  {featured.solution.map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] text-white/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div data-case-reveal className="mt-8">
                  <Link href={`/portfolio/${featured.slug}`} className="ids-btn ids-btn-primary">
                    Read the full case study <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div data-case-reveal className="self-end rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-2 text-[var(--ids-blue-soft)]">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em]">Results verification</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{featured.verificationNote}</p>
              </div>
            </div>
          </article>
        )}

        <div className="mt-16 text-center">
          <Link href="/portfolio" className="inline-flex items-center gap-1.5 font-medium text-[var(--ids-navy)] hover:text-[var(--ids-orange)]">
            View all work <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
