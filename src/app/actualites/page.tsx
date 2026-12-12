import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { getSiteContent, listNews } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("actualites", "/actualites");

export default async function ActualitesPage() {
  const [news, content] = await Promise.all([listNews(), getSiteContent()]);
  const { actualites } = content;
  const [first, ...rest] = news;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Actualités", `${SITE_URL}/actualites`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Actualités"
        title={actualites.heroTitle}
        description={actualites.heroDescription}
        img={actualites.heroImage}
      />

      <section className="mx-auto flex max-w-[1320px] flex-col gap-18 px-5 py-9 nav:px-8 nav:py-16">
        {first ? (
          <Link
            href={`/actualites/${first.slug}`}
            className="grid items-center gap-8 no-underline nav:grid-cols-2 nav:gap-14"
          >
            <div className="relative h-[210px] nav:h-[420px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={first.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
            </div>
            <div className="flex flex-col gap-4.5">
              <span className="text-[13.5px] text-muted">
                <span className="font-bold text-blue">{first.cat}</span> · {first.date}
              </span>
              <h2 className="m-0 text-[clamp(28px,3vw,40px)] font-bold leading-[1.15] tracking-tight">
                {first.title}
              </h2>
              <p className="m-0 text-[17px] text-muted">{first.body[0]}</p>
              <span className="text-[15px] font-bold">Lire l’article →</span>
            </div>
          </Link>
        ) : null}
        <div className="grid gap-12 nav:grid-cols-3 nav:gap-8">
          {rest.map((item) => (
            <Link key={item.slug} href={`/actualites/${item.slug}`} className="flex flex-col gap-4.5 no-underline">
              <div className="relative h-[120px] nav:h-[240px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
              </div>
              <span className="text-[13px] text-muted">
                <span className="font-bold text-blue">{item.cat}</span> · {item.date}
              </span>
              <span className="text-xl font-bold leading-snug tracking-tight">{item.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
