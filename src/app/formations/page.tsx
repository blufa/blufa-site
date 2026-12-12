import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { getSiteContent, listEvents } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("formations", "/formations");

export default async function FormationsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const [events, content] = await Promise.all([listEvents(), getSiteContent()]);
  const { formations } = content;
  const types = ["Tout", "Formation", "Événement"];
  const activeType = type && types.includes(type) ? type : "Tout";
  const filtered = activeType === "Tout" ? events : events.filter((e) => e.type === activeType);
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Formations", `${SITE_URL}/formations`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Formations et événements"
        title={formations.heroTitle}
        description={formations.heroDescription}
        img={formations.heroImage}
      />

      <section className="mx-auto flex max-w-[1320px] flex-col gap-10 px-5 py-12 nav:px-8 nav:py-[112px]">
        <div className="flex flex-wrap gap-2">
          {types.map((t) => {
            const active = t === activeType;
            const href = t === "Tout" ? "/formations" : `/formations?type=${encodeURIComponent(t)}`;
            const label = t === "Tout" ? "Tout" : `${t}s`;
            return (
              <Link
                key={t}
                href={href}
                className={`px-4.5 py-2.5 text-sm font-semibold no-underline ${
                  active ? "border border-ink bg-ink text-white" : "border border-line bg-white text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
        <div className="flex flex-col">
          {filtered.map((event) => {
            const isFormation = event.type === "Formation";
            const placesLabel =
              event.placesRestantes > 1
                ? `${event.placesRestantes} places disponibles`
                : `${event.placesRestantes} place disponible`;
            return (
              <Link
                key={event.slug}
                href={`/formations/${event.slug}`}
                className="flex flex-wrap items-center gap-6 border-t border-border py-8 no-underline hover:bg-[#FAFCFF]"
              >
                <div className="w-[72px] flex-none leading-none">
                  <span className="block text-[44px] font-bold tracking-tight">{event.day}</span>
                  <span className={`mt-1.5 block text-[13px] font-bold tracking-[0.1em] text-blue`}>
                    {event.month}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 basis-[240px] flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-[3px] text-[11.5px] font-bold uppercase tracking-[0.08em] ${
                        isFormation ? "bg-blue text-white" : "bg-cyan text-ink"
                      }`}
                    >
                      {event.type}
                    </span>
                    <span className="text-[13px] text-muted">
                      {event.dates} · {event.duree}
                    </span>
                  </div>
                  <span className="text-xl font-bold leading-snug tracking-tight">{event.title}</span>
                  <span className="text-[14.5px] text-muted">
                    {event.lieu} · <strong className="text-ink">{event.tarif}</strong> · {placesLabel}
                  </span>
                </div>
                <span className="whitespace-nowrap bg-blue px-5.5 py-3 text-sm font-bold text-white">
                  S’inscrire
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
