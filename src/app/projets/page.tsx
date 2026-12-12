import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { getSiteContent, listProjects } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("projets", "/projets");

export default async function ProjetsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const [projects, content] = await Promise.all([listProjects(), getSiteContent()]);
  const { projets } = content;
  const categories = ["Tous", ...Array.from(new Set(projects.map((p) => p.cat)))];
  const activeCat = cat && categories.includes(cat) ? cat : "Tous";
  const filtered = activeCat === "Tous" ? projects : projects.filter((p) => p.cat === activeCat);
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Projets", `${SITE_URL}/projets`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Projets"
        title={projets.heroTitle}
        description={projets.heroDescription}
        img={projets.heroImage}
      />

      <section className="mx-auto flex max-w-[1320px] flex-col gap-12 px-5 py-12 nav:px-8 nav:py-[112px]">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = category === activeCat;
            const href = category === "Tous" ? "/projets" : `/projets?cat=${encodeURIComponent(category)}`;
            return (
              <Link
                key={category}
                href={href}
                className={`px-4.5 py-2.5 text-sm font-semibold no-underline ${
                  active ? "border border-ink bg-ink text-white" : "border border-line bg-white text-ink"
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
        <div className="grid gap-14 nav:grid-cols-3 nav:gap-8">
          {filtered.map((project) => (
            <Link key={project._id} href={`/projets/${project.slug}`} className="flex flex-col gap-5 no-underline">
              <div className="relative h-[140px] nav:h-[280px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-blue">
                  {project.cat} · {project.annee}
                </span>
                <span className="text-xl font-bold leading-snug tracking-tight">{project.title}</span>
                <span className="text-[15px] text-muted">
                  {project.client}, {project.lieu}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
