import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JetBrains_Mono } from "next/font/google";
import { getTechArticle } from "@/lib/api/public";
import { techTag } from "@/lib/tech-tag";
import { CodeBlock } from "@/components/content/code-block";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"] });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getTechArticle(slug);
  if (!article) return {};
  return buildMetadata("blog", `/blog/${slug}`, {
    title: `${article.title} | Blufa Lab, ${article.cat}`,
    description: `${article.chapo} Article technique avec exemples de code, Blufa Lab.`,
    image: article.img,
    type: "article",
  });
}

export default async function TechArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getTechArticle(slug);
  if (!article) notFound();

  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Blufa Lab", `${SITE_URL}/blog`],
    [article.title, `${SITE_URL}/blog/${slug}`],
  ]);
  const techArticleJsonLd = {
    "@type": "TechArticle",
    headline: article.title,
    description: `${article.chapo} Article technique avec exemples de code, Blufa Lab.`,
    articleSection: article.cat,
    inLanguage: "fr",
    proficiencyLevel: article.niveau === "Débutant" ? "Beginner" : "Intermediate",
    author: { "@id": `${SITE_URL}/#org` },
    publisher: { "@id": `${SITE_URL}/#org` },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb, techArticleJsonLd]) }}
      />
      <header className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto flex max-w-[1000px] flex-col gap-5 px-5 py-11 nav:px-8 nav:py-[88px]">
          <span className="flex flex-wrap gap-2 text-[13px] text-line">
            <Link href="/" className="text-line no-underline hover:text-white">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/blog" className="text-line no-underline hover:text-white">
              Blog tech
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{article.cat}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`${jetbrainsMono.className} bg-blue px-3 py-1.5 text-[13px] text-white`}>
              {techTag(article.cat)}
            </span>
            <span className={`${jetbrainsMono.className} border border-footer-border px-2.5 py-1 text-[13px] text-line`}>
              {article.niveau}
            </span>
          </div>
          <h1 className="m-0 max-w-[900px] text-[clamp(30px,5vw,54px)] font-bold leading-[1.08] tracking-tight text-white">
            {article.title}
          </h1>
          <p className="m-0 max-w-[800px] text-[clamp(17px,2vw,20px)] leading-[1.6] text-pale-2">{article.chapo}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/mark-white.png" alt="" className="block h-11 w-11 bg-blue p-2" />
            <div className="flex flex-col gap-0.5">
              <span className="text-[15px] font-bold text-white">Jean Claude CAMARA</span>
              <span className="text-[13px] text-line">
                Fondateur &amp; CEO · {article.date} · {article.lecture} de lecture
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1000px] flex-col gap-6 px-5 py-11 nav:px-8 nav:py-[72px]">
        {article.blocks.map((block, index) =>
          block.t === "p" ? (
            <p key={index} className="m-0 text-[clamp(17px,1.6vw,19px)] leading-[1.75] text-[#1E2836]">
              {block.v}
            </p>
          ) : block.t === "h" ? (
            <h2 key={index} className="mt-6 mb-0 text-[clamp(22px,2.4vw,28px)] font-bold leading-[1.25] tracking-tight">
              {block.v}
            </h2>
          ) : (
            <CodeBlock key={index} v={block.v} lang={block.lang} file={block.file} />
          ),
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-7">
          <Link href="/blog" className="text-[15px] font-bold no-underline hover:text-blue">
            ← Tous les articles
          </Link>
          <Link
            href="/formations"
            className="bg-blue px-[22px] py-3.5 text-[15px] font-bold text-white no-underline hover:bg-ink"
          >
            Se former avec Blufa Group →
          </Link>
        </div>
      </div>
    </article>
  );
}
