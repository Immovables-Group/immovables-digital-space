import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ExternalLink, ShieldCheck, Check } from 'lucide-react';
import { caseStudies, getCaseStudy, type CaseStudy } from '@/lib/ids/content';
import { getProjectBySlug, getProjectSlugs, urlFor } from '@/lib/sanity';
import { BrowserFrame } from '@/components/home/ChapterProjects';

export const revalidate = 60;

type Params = { slug: string };

export async function generateStaticParams() {
  const sanitySlugs = await getProjectSlugs();
  const all = new Set([...caseStudies.map((c) => c.slug), ...sanitySlugs]);
  return [...all].map((slug) => ({ slug }));
}

/** Local, verified case study content first; Sanity-only projects use their CMS fields (never unverified results). */
async function loadCaseStudy(slug: string): Promise<CaseStudy | null> {
  const local = getCaseStudy(slug);
  if (local) return local;
  const project = await getProjectBySlug(slug);
  if (!project) return null;
  return {
    slug,
    client: project.client || project.title,
    industry: project.category || 'Digital project',
    summary: project.description || '',
    challenge: project.description || '',
    solution: [],
    technology: project.technologies || [],
    image: project.image ? urlFor(project.image).width(1600).url() : undefined,
    liveUrl: project.link,
    verifiedMetrics: [],
    verificationNote:
      'Outcome figures will be published here once they are measured against a documented baseline and confirmed with the client.',
  };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = await loadCaseStudy(slug);
  if (!cs) return { title: 'Case study not found' };
  return {
    title: `${cs.client} case study`,
    description: cs.summary,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      title: `${cs.client} | IDS case study`,
      description: cs.summary,
      images: cs.image ? [{ url: cs.image }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cs = await loadCaseStudy(slug);
  if (!cs) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="bg-white text-[var(--ids-navy)]">
      <header className="relative overflow-hidden bg-[var(--ids-ink)] pb-40 pt-32 text-white md:pt-40">
        <div className="ids-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="ids-container relative">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> All work
          </Link>
          <p className="ids-eyebrow mt-10 flex">Case study · {cs.industry}</p>
          <h1 className="ids-display mt-5 max-w-4xl text-[clamp(2.5rem,6vw,5rem)]">{cs.client}</h1>
          <p className="ids-lead mt-6 max-w-2xl text-white/75">{cs.summary}</p>
          {cs.liveUrl && (
            <a
              href={cs.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ids-btn ids-btn-ghost mt-8"
            >
              Visit live site <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </header>

      {cs.image && (
        <div className="ids-container relative -mt-28">
          <BrowserFrame src={cs.image} alt={`${cs.client} website built by IDS`} url={cs.liveUrl} priority />
        </div>
      )}

      <div className="ids-container grid gap-16 py-20 lg:grid-cols-[0.35fr_0.65fr] lg:py-28">
        <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Client</h2>
            <p className="mt-2 text-lg font-semibold">{cs.client}</p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Industry</h2>
            <p className="mt-2 text-lg font-semibold">{cs.industry}</p>
          </div>
          {cs.technology.length > 0 && (
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Technology used</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {cs.technology.map((t) => (
                  <span key={t} className="rounded-full bg-[var(--ids-mist)] px-3 py-1 font-mono text-[11px] text-slate-600">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="space-y-16">
          <section aria-labelledby="cs-challenge">
            <p className="ids-eyebrow">01</p>
            <h2 id="cs-challenge" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">The business challenge</h2>
            <p className="ids-lead mt-5 text-slate-600">{cs.challenge}</p>
          </section>

          {cs.solution.length > 0 && (
            <section aria-labelledby="cs-solution">
              <p className="ids-eyebrow">02</p>
              <h2 id="cs-solution" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">The solution deployed</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {cs.solution.map((s) => (
                  <li key={s} className="flex gap-3 rounded-2xl bg-[var(--ids-mist)] p-5 text-slate-700">
                    <Check size={18} className="mt-0.5 shrink-0 text-[var(--ids-orange)]" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="cs-outcomes">
            <p className="ids-eyebrow">03</p>
            <h2 id="cs-outcomes" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Verified outcomes</h2>
            {cs.verifiedMetrics.length > 0 ? (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    <tr>
                      <th className="py-3 pr-4">Result</th>
                      <th className="py-3 pr-4">Baseline</th>
                      <th className="py-3 pr-4">Period</th>
                      <th className="py-3">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cs.verifiedMetrics.map((m) => (
                      <tr key={m.label} className="border-b border-slate-100">
                        <td className="py-4 pr-4"><span className="text-2xl font-semibold text-[var(--ids-orange)]">{m.value}</span> {m.label}</td>
                        <td className="py-4 pr-4 text-slate-600">{m.baseline}</td>
                        <td className="py-4 pr-4 text-slate-600">{m.period}</td>
                        <td className="py-4 text-slate-600">{m.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-slate-200 p-6 md:p-8">
                <div className="flex items-center gap-2 text-[var(--ids-blue)]">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em]">Measurement in progress</p>
                </div>
                <p className="mt-3 leading-relaxed text-slate-600">{cs.verificationNote}</p>
                <p className="mt-4 text-sm text-slate-500">
                  Every IDS result is published with its baseline, comparison period, measurement method and data source.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      <section className="bg-[var(--ids-ink)] py-20 text-white">
        <div className="ids-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="ids-eyebrow">Next case study</p>
            <Link href={`/portfolio/${next.slug}`} className="mt-3 inline-flex items-center gap-2 text-3xl font-semibold tracking-tight hover:text-[var(--ids-orange)] md:text-4xl">
              {next.client} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?intent=strategy" className="ids-btn ids-btn-primary">Book a Strategy Session</Link>
            <Link href="/free-audit" className="ids-btn ids-btn-ghost">Request a Digital Audit</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
