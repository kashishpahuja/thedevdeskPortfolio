import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import MagneticButton from "@/components/common/MagneticButton";

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const s = getService((await params).slug);
  return s ? { title: `${s.title} | Property Treat Canada`, description: s.blurb } : {};
}

export default async function ServicePage({ params }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = services.filter((x) => x.slug !== s.slug && x.pillar === s.pillar).slice(0, 3);
  const more = related.length ? related : services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <section className="bg-brand px-5 pb-20 pt-40 text-white md:px-14 md:pb-28 md:pt-52">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 text-xs font-bold tracking-[0.28em] text-white/80">{s.pillar.toUpperCase()} · PROPERTY TREAT CANADA</p>
          <h1 className="max-w-4xl text-[clamp(2.4rem,7vw,6.5rem)] font-extrabold leading-[0.98] tracking-tight">{s.title}</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85">{s.blurb}</p>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 md:px-14 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
          <h2 className="text-3xl font-extrabold tracking-tight md:col-span-4 md:text-4xl">What we offer</h2>
          <ul className="grid gap-3 sm:grid-cols-2 md:col-span-8">
            {s.items.map((it, n) => (
              <li key={it} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 text-sm font-semibold">
                <span className="text-xs font-extrabold text-brand">{String(n + 1).padStart(2, "0")}</span>{it}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-white md:px-14">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="mb-8 text-2xl font-extrabold tracking-tight">Related services</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {more.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-brand">
                <p className="text-xs font-bold tracking-[0.25em] text-white/60">{r.items.length} SERVICES</p>
                <p className="mt-2 text-xl font-extrabold">{r.title}</p>
              </Link>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-start gap-4">
            <p className="text-2xl font-extrabold">Interested in {s.title.toLowerCase()}?</p>
            <MagneticButton href="/contact">GET A FREE QUOTE</MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
