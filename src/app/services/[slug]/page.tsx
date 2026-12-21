import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { serviceDetails, getServiceDetail, capabilities, caseStudies } from '@/lib/ids/content';

type Params = { slug: string };

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceDetail(slug);
  if (!s) return { title: 'Service not found' };
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getServiceDetail(slug);
  if (!s) notFound();
  const cap = capabilities.find((c) => c.id === s.capability)!;
  const related = cap.connects.map((id) => capabilities.find((c) => c.id === id)!);
  const others = serviceDetails.filter((x) => x.slug !== s.slug);
  const work = caseStudies.filter((c) => c.image).slice(0, 3);

  return (
    <article className="bg-white text-[var(--ids-navy)]">
      <header className="relative overflow-hidden bg-[var(--ids-ink)] pb-24 pt-32 text-white md:pt-40">
        <div className="ids-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="ids-container relative">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> All services
          </Link>
          <p className="ids-eyebrow mt-10 flex">Part of {cap.name}</p>
          <h1 className="ids-display mt-5 max-w-4xl text-[clamp(2.5rem,6vw,5rem)]">{s.title}</h1>
          <p className="ids-lead mt-6 max-w-2xl text-white/75">{s.description}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact?intent=${s.anchor}`} className="ids-btn ids-btn-primary">
              Discuss {s.title.toLowerCase()} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/free-audit" className="ids-btn ids-btn-ghost">Request a Digital Audit</Link>
          </div>
        </div>
      </header>

      <div className="ids-container grid gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <section aria-labelledby="svc-what">
          <p className="ids-eyebrow">What we deliver</p>
          <h2 id="svc-what" className="mt-3 text-3xl font-semibold tracking-tight">Capabilities</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {s.features.map((f) => (
              <li key={f} className="flex gap-3 rounded-2xl bg-[var(--ids-mist)] p-4">
                <Check size={18} className="mt-0.5 shrink-0 text-[var(--ids-orange)]" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="svc-why">
          <p className="ids-eyebrow">Why it matters</p>
          <h2 id="svc-why" className="mt-3 text-3xl font-semibold tracking-tight">What your business gains</h2>
          <ul className="mt-6 space-y-3">
            {s.benefits.map((b) => (
              <li key={b} className="flex gap-3 border-b border-slate-100 pb-3 text-lg">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ids-orange)]" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-[var(--ids-mist)] py-20">
        <div className="ids-container">
          <p className="ids-eyebrow">Connected systems</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight">{cap.name} works best alongside</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} href={r.href} className="group rounded-2xl bg-white p-6 transition-shadow hover:shadow-xl">
                <p className="text-lg font-semibold group-hover:text-[var(--ids-orange)]">{r.name}</p>
                <p className="mt-2 text-sm text-slate-600">{r.description}</p>
              </Link>
            ))}
          </div>
          <h2 className="mt-16 text-xl font-semibold">Recent work</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {work.map((w) => (
              <Link key={w.slug} href={`/portfolio/${w.slug}`} className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-4 py-2 text-sm hover:border-[var(--ids-orange)] hover:text-[var(--ids-orange)]">
                {w.client} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <h2 className="mt-12 text-xl font-semibold">Other services</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-full bg-white px-4 py-2 text-sm hover:text-[var(--ids-orange)]">
                {o.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
