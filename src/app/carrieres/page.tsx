import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CareerForm } from "@/components/content/career-form";
import { getSiteContent } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("carrieres", "/carrieres");

export default async function CarrieresPage() {
  const { carrieres } = await getSiteContent();
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Carrières", `${SITE_URL}/carrieres`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Carrières"
        title={carrieres.heroTitle}
        description={carrieres.heroDescription}
        img={carrieres.heroImage}
      />

      <section className="mx-auto grid max-w-[1320px] gap-16 px-5 py-11 nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-20">
        <div className="flex flex-col gap-5">
          <p className="m-0 text-lg text-muted">{carrieres.intro}</p>
          <div className="flex flex-col gap-1.5 border-t border-border pt-5 text-[15px]">
            <span className="text-muted">Vous pouvez aussi écrire à</span>
            <a href={`mailto:${carrieres.email}`} className="font-bold">
              {carrieres.email}
            </a>
          </div>
        </div>
        <CareerForm />
      </section>
    </>
  );
}
