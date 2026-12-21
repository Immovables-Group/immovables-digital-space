'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bot, Workflow, Database, Globe, BarChart3, Code2, Server } from 'lucide-react';
import { capabilities, type CapabilityId } from '@/lib/ids/content';
import KineticHeading from '@/components/ids/KineticHeading';
import { gsap, useGsap } from '@/components/ids/motion';

const icons: Record<CapabilityId, React.ElementType> = {
  'ai-employees': Bot,
  automation: Workflow,
  erp: Database,
  visibility: Globe,
  analytics: BarChart3,
  'custom-software': Code2,
  infrastructure: Server,
};

const SIZE = 600;
const C = SIZE / 2;
const R = 228;

const positions = capabilities.map((_, i) => {
  const angle = (i / capabilities.length) * Math.PI * 2 - Math.PI / 2;
  return { x: C + Math.cos(angle) * R, y: C + Math.sin(angle) * R };
});

export default function ChapterEngine() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const sel = selected !== null ? capabilities[selected] : null;
  const linked = new Set(sel ? sel.connects : []);

  useGsap(root, () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-engine]', start: 'top 75%', once: true } });
    tl.from('[data-engine-core]', { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 1, ease: 'expo.out' })
      .from('[data-engine-spokes]', { scale: 0.3, opacity: 0, svgOrigin: `${C} ${C}`, duration: 1, ease: 'power3.out' }, 0.3)
      .from('[data-engine-node]', { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(1.8)', stagger: 0.07 }, 0.6)
      .from('[data-engine-panel]', { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.9);
    gsap.to('[data-engine-orbit]', { rotate: 360, transformOrigin: '50% 50%', duration: 120, ease: 'none', repeat: -1 });
  });

  return (
    <section
      ref={root}
      id="chapter-04"
      aria-labelledby="chapter-04-title"
      className="ids-section scroll-mt-16 overflow-hidden bg-gradient-to-b from-[var(--ids-ink)] to-[var(--ids-navy)] text-white"
    >
      <div className="ids-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="ids-eyebrow mb-6 justify-center">Chapter 04 · Intelligent business systems</p>
          <KineticHeading
            id="chapter-04-title"
            text="Meet the Systems That Make Businesses Work Smarter."
            accent={['Smarter.', 'Smarter']}
            className="ids-h2"
          />
          <p className="ids-lead mt-6 text-white/70">
            Seven capabilities, one engine. Most businesses start with one or two and connect more as they grow. Select a system to see what it does and what it works with.
          </p>
        </div>

        <div data-engine className="mt-16 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative mx-auto aspect-square w-full max-w-[600px]">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <radialGradient id="engineGlow">
                  <stop offset="0%" stopColor="#F15924" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F15924" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g data-engine-orbit>
                <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(127,168,255,0.18)" strokeDasharray="2 10" />
                <circle cx={C} cy={C} r={R - 70} fill="none" stroke="rgba(127,168,255,0.1)" />
              </g>
              <g data-engine-spokes style={{ transformOrigin: '50% 50%' }}>
              {positions.map((p, i) => {
                const on = selected === null || selected === i || linked.has(capabilities[i].id);
                return (
                  <line
                    key={`s-${i}`}
                    x1={C}
                    y1={C}
                    x2={p.x}
                    y2={p.y}
                    stroke={on ? '#F15924' : 'rgba(127,168,255,0.15)'}
                    strokeOpacity={on ? 0.75 : 1}
                    strokeWidth={selected === i ? 2.5 : 1.25}
                    className="ids-flow transition-[stroke,stroke-width] duration-500"
                  />
                );
              })}
              </g>
              {sel &&
                sel.connects.map((cid) => {
                  const j = capabilities.findIndex((c) => c.id === cid);
                  const a = positions[selected!];
                  const b = positions[j];
                  return (
                    <path
                      key={`l-${cid}`}
                      d={`M${a.x},${a.y} Q${C},${C} ${b.x},${b.y}`}
                      fill="none"
                      stroke="#7FA8FF"
                      strokeWidth="1.5"
                      className="ids-flow"
                    />
                  );
                })}
              <g data-engine-core>
                <circle cx={C} cy={C} r="120" fill="url(#engineGlow)" />
                <circle cx={C} cy={C} r="74" fill="#061325" stroke="#F15924" strokeWidth="2" />
              </g>
            </svg>

            <div className="pointer-events-none absolute left-1/2 top-1/2 w-[26%] -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--ids-orange)] sm:text-[11px]">IDS</p>
              <p className="mt-1 text-[10px] font-semibold leading-tight sm:text-sm">Intelligent Business Engine</p>
            </div>

            {capabilities.map((cap, i) => {
              const Icon = icons[cap.id];
              const p = positions[i];
              const isSel = selected === i;
              const isLinked = linked.has(cap.id);
              return (
                <div
                  key={cap.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%` }}
                >
                <div data-engine-node>
                <button
                  type="button"
                  aria-pressed={isSel}
                  onClick={() => setSelected(isSel ? null : i)}
                  className={`ids-focus flex flex-col items-center gap-1.5 rounded-2xl px-1 text-center transition-all duration-300 ${
                    selected !== null && !isSel && !isLinked ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 sm:h-14 sm:w-14 ${
                      isSel
                        ? 'scale-110 border-[var(--ids-orange)] bg-[var(--ids-orange)] text-white shadow-[0_0_40px_rgba(241,89,36,0.6)]'
                        : isLinked
                          ? 'border-[var(--ids-blue-soft)] bg-[var(--ids-navy-2)] text-[var(--ids-blue-soft)]'
                          : 'border-white/15 bg-[var(--ids-navy)] text-white hover:border-[var(--ids-orange)]'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="max-w-[6.5rem] text-[10px] font-medium leading-tight text-white/90 sm:text-xs">{cap.name}</span>
                </button>
                </div>
                </div>
              );
            })}
          </div>

          <div data-engine-panel className="ids-glass rounded-[2rem] p-7 md:p-9" aria-live="polite">
            {sel ? (
              <div key={sel.id}>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ids-orange)]">Selected system</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{sel.name}</h3>
                <p className="mt-4 leading-relaxed text-white/75">{sel.description}</p>
                <h4 className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Includes</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {sel.examples.map((ex) => (
                    <li key={ex} className="flex gap-2 text-sm text-white/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <h4 className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">You may need it when</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{sel.startsWhen}</p>
                <h4 className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Works well with</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sel.connects.map((cid) => {
                    const c = capabilities.find((x) => x.id === cid)!;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setSelected(capabilities.indexOf(c))}
                        className="ids-focus rounded-full border border-[var(--ids-blue-soft)]/40 px-3 py-1 text-sm text-[var(--ids-blue-soft)] hover:bg-[var(--ids-blue-soft)]/10"
                      >
                        {c.name}
                      </button>
                    );
                  })}
                </div>
                <Link href={sel.href} className="mt-8 inline-flex items-center gap-1 font-medium text-[var(--ids-orange)] hover:underline">
                  Explore {sel.name} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ids-orange)]">How it works</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">Start with one system. Connect the rest when you are ready.</h3>
                <p className="mt-4 leading-relaxed text-white/75">
                  Every capability works on its own. Connected, they share data, so an enquiry answered by an AI assistant can update your CRM, trigger a follow-up and show up in your reports without anyone re-typing it.
                </p>
                <p className="mt-4 leading-relaxed text-white/75">
                  We recommend only what your business needs now. The free audit tells you where to start.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setSelected(0)} className="ids-btn ids-btn-ghost">
                    Explore the systems
                  </button>
                  <Link href="/free-audit" className="ids-btn ids-btn-primary">
                    Find my starting point
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
