import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Placeholder } from "@/components/content/placeholder";
import { getSiteContent, toAssetUrl } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("groupe", "/groupe");

export default async function GroupePage() {
  const { groupe } = await getSiteContent();
  const { direction } = groupe;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Le Groupe", `${SITE_URL}/groupe`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero crumb="Le Groupe" title={groupe.heroTitle} description={groupe.heroDescription} img={groupe.heroImage} />

      <section className="mx-auto grid max-w-[1320px] items-start gap-16 px-5 py-[57px] nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-[104px]">
        <div className="relative h-[260px] nav:h-[520px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={groupe.introImage} alt="" className="absolute inset-0 block h-full w-full object-cover" />
        </div>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3.5 border-t-2 border-ink pt-6">
            <h2 className="m-0 text-[28px] font-bold tracking-tight">Mission</h2>
            <p className="m-0 text-[17px] text-muted">{groupe.mission}</p>
          </div>
          <div className="flex flex-col gap-3.5 border-t-2 border-ink pt-6">
            <h2 className="m-0 text-[28px] font-bold tracking-tight">Vision</h2>
            <p className="m-0 text-[17px] text-muted">{groupe.vision}</p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-blue text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/mark-white.png"
          alt=""
          className="pointer-events-none absolute -left-[200px] -top-[120px] block h-[640px] w-[640px] opacity-10"
        />
        <div className="relative mx-auto flex flex-col items-center gap-5 px-5 py-16 text-center nav:px-8 nav:py-[120px]">
          <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-white">Notre devise</span>
          <span className="text-[clamp(40px,5.5vw,80px)] font-bold leading-[1.05] tracking-tight">
            {groupe.devise}
          </span>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-16 px-5 py-[57px] nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-[104px]">
        <div className="flex flex-col gap-7">
          <h2 className="m-0 text-[28px] font-bold tracking-tight">Direction</h2>
          <div className="flex flex-wrap items-end gap-7">
            {direction.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={toAssetUrl(direction.photoUrl)}
                alt={direction.nom}
                className="h-[270px] w-[220px] object-cover"
              />
            ) : (
              <Placeholder label="Portrait" className="h-[270px] w-[220px]" />
            )}
            <div className="flex flex-col gap-1 pb-1.5">
              <span className="text-xl font-bold">{direction.nom}</span>
              <span className="text-[15px] text-muted">{direction.titre}</span>
              <span className="text-[15px] text-muted">{direction.sousTitre}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="m-0 text-[28px] font-bold tracking-tight">Informations légales</h2>
          <div className="flex flex-col">
            {groupe.legal.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[minmax(0,180px)_minmax(0,1fr)] gap-4 border-t border-border py-3.5 text-[15px]"
              >
                <span className="text-muted">{row.label}</span>
                <span className="font-semibold">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
