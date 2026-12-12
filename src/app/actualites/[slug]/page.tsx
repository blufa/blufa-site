import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNews(slug);
  if (!article) return {};
  return buildMetadata("actualites", `/actualites/${slug}`, {
    title: `${article.title} | Actualités Blufa Group`,
    description: (article.body[0] ?? "").slice(0, 155),
    image: article.img,
    type: "article",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getNews(slug);
  if (!article) notFound();

  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Actualités", `${SITE_URL}/actualites`],
    [article.title, `${SITE_URL}/actualites/${slug}`],
  ]);
  const newsArticle = {
    "@type": "NewsArticle",
    headline: article.title,
    description: (article.body[0] ?? "").slice(0, 155),
    image: article.img,
    articleSection: article.cat,
    inLanguage: "fr",
    author: { "@id": `${SITE_URL}/#org` },
    publisher: { "@id": `${SITE_URL}/#org` },
    mainEntityOfPage: `${SITE_URL}/actualites/${slug}`,
  };

  return (
    <article className="mx-auto flex max-w-[1320px] flex-col gap-7 px-5 py-9 nav:px-8 nav:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb, newsArticle]) }}
      />
      <span className="text-[13px] text-muted">
        <Link href="/" className="text-muted no-underline hover:text-blue">
          Accueil
        </Link>{" "}
        /{" "}
        <Link href="/actualites" className="text-muted no-underline hover:text-blue">
          Actualités
        </Link>
      </span>
      <div className="flex max-w-[900px] flex-col gap-5">
        <span className="text-sm text-muted">
          <span className="font-bold text-blue">{article.cat}</span> · {article.date}
        </span>
        <h1 className="m-0 text-[clamp(34px,4.2vw,58px)] font-bold leading-[1.08] tracking-tight">
          {article.title}
        </h1>
      </div>
      <div className="relative mt-4 h-[240px] nav:h-[540px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={article.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
      </div>
      <div className="mt-8 flex flex-wrap gap-14">
        <div className="flex flex-none basis-[160px] flex-col gap-2.5 text-[13px] text-muted">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-ink">Partager</span>
          <span>Facebook</span>
          <span>LinkedIn</span>
          <span>WhatsApp</span>
        </div>
        <div className="flex min-w-0 max-w-[760px] flex-1 basis-[480px] flex-col gap-5.5">
          {article.body.map((paragraph, index) => (
            <p key={index} className="m-0 text-lg leading-[1.75]">
              {paragraph}
            </p>
          ))}
          <Link href="/actualites" className="mt-6 self-start text-[15px] font-bold no-underline hover:text-blue">
            ← Toutes les actualités
          </Link>
        </div>
      </div>
    </article>
  );
}
