import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { listTechArticles } from "@/lib/api/public";
import { techTag } from "@/lib/tech-tag";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"] });

export const metadata: Metadata = buildMetadata("blog", "/blog");

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const articles = await listTechArticles();
  const categories = ["Tous", ...Array.from(new Set(articles.map((a) => a.cat)))];
  const activeCat = cat && categories.includes(cat) ? cat : "Tous";
  const filtered = activeCat === "Tous" ? articles : articles.filter((a) => a.cat === activeCat);
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Blog tech", `${SITE_URL}/blog`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/mark-blue.png"
          alt=""
          className="pointer-events-none absolute -right-[140px] -bottom-[220px] block h-[560px] w-[560px] opacity-[0.22]"
        />
        <div className="relative mx-auto flex min-h-[340px] max-w-[1320px] flex-col justify-end gap-5 px-5 py-12 nav:min-h-[460px] nav:px-8 nav:py-24">
          <span className="flex flex-wrap gap-2 text-[13px] text-line">
            <Link href="/" className="text-line no-underline hover:text-white">
              Accueil
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">Blog tech</span>
          </span>
          <span className={`${jetbrainsMono.className} text-[15px] text-cyan`}>{"// Blufa Lab"}</span>
          <h1 className="m-0 max-w-[960px] text-[clamp(34px,8vw,72px)] font-bold leading-[1.02] tracking-tight text-white">
            Le blog technique de Blufa Group
          </h1>
          <p className="m-0 max-w-[720px] text-[clamp(17px,2vw,19px)] text-pale-2">
            Java, Node.js, architectures logicielles, design patterns : des articles pratiques avec du code,
            écrits par nos ingénieurs pour les développeurs guinéens.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1320px] flex-col gap-10 px-5 py-12 nav:px-8 nav:py-[112px]">
        <div className="flex flex-wrap gap-2.5">
          {categories.map((category) => {
            const active = category === activeCat;
            const href = category === "Tous" ? "/blog" : `/blog?cat=${encodeURIComponent(category)}`;
            return (
              <Link
                key={category}
                href={href}
                className={`${jetbrainsMono.className} px-4 py-2.5 text-sm no-underline ${
                  active ? "border border-ink bg-ink text-white" : "border border-border-2 bg-white text-ink"
                }`}
              >
                {category}
              </Link>
            );
          })}
        </div>
        <div className="flex flex-col border-t border-ink">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="flex flex-wrap items-center gap-5 border-b border-border py-8 no-underline hover:bg-[#F7F9FC]"
            >
              <span className={`${jetbrainsMono.className} flex-none basis-[150px] text-sm text-blue`}>
                {techTag(article.cat)}
              </span>
              <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-2.5">
                <span className="text-[clamp(21px,2.2vw,28px)] font-bold leading-[1.2] tracking-tight">
                  {article.title}
                </span>
                <span className="text-base leading-[1.6] text-muted">{article.chapo}</span>
                <span className="text-[13px] text-muted">
                  {article.date} · {article.lecture} de lecture · {article.niveau}
                </span>
              </div>
              <div className="relative h-[90px] w-full flex-none basis-[120px] overflow-hidden nav:h-[140px] nav:w-[220px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={article.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
