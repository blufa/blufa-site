import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return buildMetadata("projets", `/projets/${slug}`, {
    title: `${project.title} | Projet ${project.cat}, Blufa Group`,
    description: `${project.contexte} ${project.resultat}`,
    image: project.img,
  });
}

export default async function ProjetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Projets", `${SITE_URL}/projets`],
    [project.title, `${SITE_URL}/projets/${slug}`],
  ]);
  const creativeWork = {
    "@type": "CreativeWork",
    name: project.title,
    description: project.solution,
    creator: { "@id": `${SITE_URL}/#org` },
    image: project.img,
    dateCreated: project.annee,
    locationCreated: project.lieu,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb, creativeWork]) }}
      />
      <section className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 pt-9 nav:px-8 nav:pt-16">
        <span className="text-[13px] text-muted">
          <Link href="/" className="text-muted no-underline hover:text-blue">
            Accueil
          </Link>{" "}
          /{" "}
          <Link href="/projets" className="text-muted no-underline hover:text-blue">
            Projets
          </Link>{" "}
          / {project.title}
        </span>
        <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-blue">{project.cat}</span>
        <h1 className="m-0 max-w-[1000px] text-[clamp(36px,4.6vw,64px)] font-bold leading-[1.05] tracking-tight">
          {project.title}
        </h1>
        <div className="mt-4 grid border-y border-border nav:grid-cols-4">
          <InfoCell label="Client" value={project.client} />
          <InfoCell label="Lieu" value={project.lieu} />
          <InfoCell label="Expertise" value={project.cat} />
          <InfoCell label="Année" value={project.annee} />
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pt-12 nav:px-8">
        <div className="relative h-[280px] nav:h-[560px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto flex max-w-[1320px] flex-col px-5 py-11 nav:px-8 nav:py-20">
        <Block title="Contexte" text={project.contexte} first />
        <Block title="Solution" text={project.solution} />
        <Block title="Résultat" text={project.resultat} />
        <Link href="/projets" className="mt-8 self-start text-[15px] font-bold no-underline hover:text-blue">
          ← Tous les projets
        </Link>
      </section>
    </>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 py-5">
      <span className="text-[13px] text-muted">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function Block({ title, text, first = false }: { title: string; text: string; first?: boolean }) {
  return (
    <div
      className={`grid gap-3 py-8 nav:grid-cols-[minmax(0,300px)_1fr] nav:gap-16 ${
        first ? "border-t-2 border-ink" : "border-t border-border"
      }`}
    >
      <h2 className="m-0 text-2xl font-bold">{title}</h2>
      <p className="m-0 text-lg text-muted">{text}</p>
    </div>
  );
}
