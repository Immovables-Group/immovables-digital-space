'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarCheck, ClipboardCheck, MessageCircle, Phone, Mail } from 'lucide-react';
import { brand } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import NetworkCanvas, { type Hub } from '@/components/ids/NetworkCanvas';
import { gsap, useGsap } from '@/components/ids/motion';

const hubs: Hub[] = [
  { label: 'Strategy', x: 0.15, y: 0.3 },
  { label: 'Audit', x: 0.5, y: 0.18 },
  { label: 'Build', x: 0.85, y: 0.32 },
  { label: 'Grow', x: 0.7, y: 0.78 },
  { label: 'Support', x: 0.3, y: 0.8 },
];

const paths = [
  {
    icon: CalendarCheck,
    title: 'Book a Strategy Session',
    text: 'A focused conversation about your goals, your operations and where technology can help.',
    href: '/contact?intent=strategy',
    cta: 'Book a session',
    primary: true,
  },
  {
    icon: ClipboardCheck,
    title: 'Request a Digital Audit',
    text: 'A free review of your digital presence and operations, with practical next steps.',
    href: '/free-audit',
    cta: 'Request an audit',
  },
  {
    icon: MessageCircle,
    title: 'Contact IDS',
    text: 'Questions about a project, enterprise software, AI or automation? Talk to the team.',
    href: '/contact',
    cta: 'Contact us',
  },
];

export default function ChapterFinal() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, () => {
    gsap.from('[data-final-card]', {
      y: 60,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: { trigger: '[data-final-cards]', start: 'top 85%', once: true },
    });
    gsap.fromTo('[data-final-bg]', { yPercent: -8 }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section
      ref={root}
      id="chapter-07"
      aria-labelledby="chapter-07-title"
      className="relative isolate scroll-mt-16 overflow-hidden bg-[var(--ids-ink)] py-[clamp(6rem,12vw,10rem)] text-white"
    >
      <div data-final-bg className="absolute inset-[-10%] -z-10 opacity-60">
        <NetworkCanvas hubs={hubs} density={30} />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,rgba(241,89,36,0.45),transparent_60%)]" />

      <div className="ids-container">
        <div className="mx-auto max-w-4xl text-center">
          <p className="ids-eyebrow mb-6 justify-center">Chapter 07 · Let&apos;s transform your business</p>
          <KineticHeading
            id="chapter-07-title"
            text="Your Next Stage of Growth Starts With Better Systems."
            accent={['Better', 'Systems.']}
            className="ids-display text-[clamp(2.4rem,5.6vw,5rem)]"
          />
          <p className="ids-lead mx-auto mt-6 max-w-2xl text-white/70">
            Choose how you would like to start. Every conversation begins with understanding your business, not selling a product.
          </p>
        </div>

        <div data-final-cards className="mt-16 grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <div key={p.title} data-final-card className="flex">
            <Link
              href={p.href}
              className={`ids-focus group flex w-full flex-col rounded-[1.75rem] border p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                p.primary
                  ? 'border-[var(--ids-orange)] bg-[var(--ids-orange)] text-white shadow-[0_30px_60px_-20px_rgba(241,89,36,0.6)]'
                  : 'ids-glass border-white/15 hover:border-white/40'
              }`}
            >
              <p.icon size={28} aria-hidden="true" className={p.primary ? 'text-white' : 'text-[var(--ids-orange)]'} />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className={`mt-3 flex-1 text-sm leading-relaxed ${p.primary ? 'text-white/85' : 'text-white/70'}`}>{p.text}</p>
              <span className="mt-8 inline-flex items-center gap-1.5 font-semibold">
                {p.cta} <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-x-8 gap-y-3 text-sm text-white/70 sm:flex-row">
          <a href={brand.phoneHrefs[0]} className="inline-flex items-center gap-2 hover:text-white">
            <Phone size={16} aria-hidden="true" /> {brand.phones[0]}
          </a>
          <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          </a>
          <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 hover:text-white">
            <Mail size={16} aria-hidden="true" /> {brand.email}
          </a>
        </div>
      </div>
    </section>
  );
}
