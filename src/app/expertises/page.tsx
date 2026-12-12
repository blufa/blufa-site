import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { getSiteContent, listServices } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("expertises", "/expertises");

const STEPS = [
  ["Écoute", "Analyse du besoin et du contexte."],
  ["Conception", "Architecture, maquettes, plan de projet."],
  ["Réalisation", "Développement par étapes validées."],
  ["Déploiement", "Installation, migration, formation des équipes."],
  ["Maintenance", "Support, mises à jour et évolutions."],
];

const CLIENTS = [
  "Administrations publiques",
  "Collectivités locales",
  "Institutions internationales",
  "Entreprises privées",
  "PME",
  "ONG",
  "Établissements d’enseignement",
];

export default async function ExpertisesPage() {
  const [services, content] = await Promise.all([listServices(), getSiteContent()]);
  const { expertises } = content;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Expertises", `${SITE_URL}/expertises`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Expertises"
        title={expertises.heroTitle}
        description={expertises.heroDescription}
        img={expertises.heroImage}
      />

      <section className="mx-auto max-w-[1320px] px-5 py-14 nav:px-8 nav:py-[104px]">
        {services.map((service, index) => (
          <div
            key={service._id}
            className="grid gap-4 border-b border-border py-11 nav:grid-cols-[minmax(0,300px)_1fr] nav:gap-16"
          >
            <div className="flex items-baseline gap-6">
              <span className="text-[15px] font-bold text-blue">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="m-0 text-[26px] font-bold leading-[1.25] tracking-tight">{service.title}</h2>
            </div>
            <p className="m-0 text-[17px] text-muted">{service.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-blue text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 py-14 nav:px-8 nav:py-[104px]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
              <span className="h-0.5 w-10 bg-white" />
              Méthode
            </div>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold tracking-tight">
              Comment nous travaillons
            </h2>
          </div>
          <div className="grid gap-8 nav:grid-cols-5">
            {STEPS.map(([title, text], index) => (
              <div key={title} className="flex flex-col gap-2.5 border-t border-white/70 pt-5.5">
                <span className="text-sm font-bold">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg font-bold">{title}</span>
                <span className="text-[14.5px] text-pale-2">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-[104px]">
        <h2 className="m-0 text-[clamp(28px,3vw,38px)] font-bold leading-[1.15] tracking-tight">
          Nous travaillons avec
        </h2>
        <div className="flex flex-wrap content-start gap-2.5">
          {CLIENTS.map((client) => (
            <span key={client} className="border border-line px-4.5 py-2.5 text-[15px] font-semibold">
              {client}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
