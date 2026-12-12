import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";
import { getSiteContent, listEvents, listNews, listProjects, listServices, listTechArticles } from "@/lib/api/public";
import { techTag } from "@/lib/tech-tag";
import { NewsletterForm } from "@/components/content/newsletter-form";
import { buildMetadata, jsonLdScript } from "@/lib/seo";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"] });

export const metadata: Metadata = buildMetadata("accueil", "/");

const PUBLICS = [
  {
    k: "Institutions et État",
    t: "Moderniser les services publics",
    d: "Systèmes d’information, audits, formation des agents et réponse aux appels d’offres publics.",
    cta: "Voir nos références",
    href: "/projets",
  },
  {
    k: "Investisseurs et partenaires",
    t: "Un groupe qui se structure",
    d: "Une activité numérique en place et de futurs pôles : agriculture, élevage, agro-transformation et énergie.",
    cta: "Découvrir le groupe",
    href: "/groupe",
  },
  {
    k: "Entreprises",
    t: "Des outils sur mesure",
    d: "Logiciels, ERP, réseaux, hébergement et messagerie professionnelle pour PME et grandes structures.",
    cta: "Demander un devis",
    href: "/contact",
  },
  {
    k: "Jeunes",
    t: "Se former, apprendre, candidater",
    d: "Formations pratiques à Coyah, articles gratuits de Blufa Lab et candidatures spontanées.",
    cta: "Voir les formations",
    href: "/formations",
  },
];

const FAQ = [
  {
    q: "Qu’est-ce que Blufa Group ?",
    a: "Blufa Group SARLU est une société guinéenne fondée par un ingénieur informaticien et basée à Coyah. Son activité est le numérique : logiciels, infrastructures, conseil et formation.",
  },
  {
    q: "Quels services numériques propose Blufa Group en Guinée ?",
    a: "Développement de logiciels et d’ERP, applications web et mobiles, conseil et transformation digitale, cloud et réseaux, matériel informatique, formation, et réponse aux marchés publics et privés.",
  },
  {
    q: "Comment s’inscrire à une formation ?",
    a: "Choisissez une session dans le calendrier, remplissez le formulaire d’inscription en ligne puis réglez par Orange Money, MTN MoMo ou virement. Une référence d’inscription vous est remise.",
  },
  {
    q: "Où se trouvent les formations ?",
    a: "Les formations ont lieu au siège de Blufa Group, quartier Somayah, commune de Coyah, en petits groupes. Les conférences peuvent se tenir à Conakry.",
  },
  {
    q: "Blufa Group répond-il aux appels d’offres ?",
    a: "Oui. Blufa Group soumet et exécute des marchés de prestations intellectuelles, de fournitures et de services numériques pour les administrations, collectivités, institutions internationales et entreprises.",
  },
  {
    q: "Comment contacter Blufa Group ?",
    a: "Par le formulaire de contact, par WhatsApp au +224 614 32 42 99 ou par e-mail. La réponse est donnée sous 48 heures ouvrées.",
  },
];

export default async function HomePage() {
  const [services, events, projects, news, content, techArticles] = await Promise.all([
    listServices(),
    listEvents(),
    listProjects(),
    listNews(),
    getSiteContent(),
    listTechArticles(),
  ]);
  const techUne = techArticles.slice(0, 3);

  const firstEvent = events[0];
  const firstProject = projects[0];
  const firstNews = news[0];
  const projMain = projects[0];
  const projSide = projects.slice(1, 3);
  const eventsUne = events.slice(0, 4);
  const newsUne = news.slice(0, 3);
  const home = content.home;

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([faqJsonLd]) }} />
      {/* ACCUEIL — hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/mark-blue.png"
            alt=""
            className="absolute -left-[300px] -top-[160px] block h-[820px] w-[820px] opacity-[0.09]"
          />
        </div>
        <div className="relative mx-auto max-w-[1320px] px-5 pt-[57px] nav:px-8 nav:pt-[104px]">
          <div className="grid items-end gap-14 nav:grid-cols-2 nav:gap-[72px]">
            <div className="flex flex-col gap-8 pb-2">
              <div className="flex items-center gap-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-blue">
                <span className="h-0.5 w-10 bg-blue" />
                {home.heroKicker}
              </div>
              <h1 className="m-0 text-[clamp(46px,11vw,104px)] font-bold leading-[0.98] tracking-tight">
                {home.heroTitleLine1}
                <br />
                {home.heroTitleLine2}
              </h1>
              <p className="m-0 max-w-[520px] text-lg leading-[1.65] text-muted nav:text-[19px]">
                {home.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/expertises"
                  className="bg-blue px-7 py-4 text-[15px] font-semibold text-white no-underline hover:bg-blue-dark"
                >
                  Nos expertises
                </Link>
                <Link
                  href="/formations"
                  className="border border-ink px-7 py-[15px] text-[15px] font-semibold text-ink no-underline hover:bg-ink hover:text-white"
                >
                  Calendrier des formations
                </Link>
              </div>
            </div>
            <div className="relative h-[clamp(270px,60vw,540px)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={home.heroImage} alt="" className="absolute inset-0 block h-full w-full object-cover" />
              <div className="absolute left-0 top-0 flex h-[clamp(96px,16vw,148px)] w-[clamp(96px,16vw,148px)] items-center justify-center bg-blue">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/mark-white.png" alt="Blufa Group" className="block h-[62%] w-[62%]" />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-[72px] flex flex-col gap-4.5">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-blue shadow-[0_0_0_4px_rgba(0,104,255,0.18)]" />
              À la une
            </div>
            <div className="mb-[-64px] grid gap-4 nav:grid-cols-3">
              {firstEvent ? (
                <UneCard
                  label={`${firstEvent.type} · ${firstEvent.dates}`}
                  title={firstEvent.title}
                  cta="S’inscrire"
                  href={`/formations/${firstEvent.slug}`}
                  img="https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=600&q=70"
                  bg="bg-blue"
                  fg="text-white"
                  accent="text-pale"
                />
              ) : null}
              {firstProject ? (
                <UneCard
                  label={`Projet · ${firstProject.cat}`}
                  title={firstProject.title}
                  cta="Voir le projet"
                  href={`/projets/${firstProject.slug}`}
                  img="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=70"
                  bg="bg-ink"
                  fg="text-white"
                  accent="text-cyan"
                />
              ) : null}
              {firstNews ? (
                <UneCard
                  label={`Actualité · ${firstNews.date}`}
                  title={firstNews.title}
                  cta="Lire l’article"
                  href={`/actualites/${firstNews.slug}`}
                  img={firstNews.img}
                  bg="bg-white"
                  fg="text-ink"
                  accent="text-blue"
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Le groupe — teaser */}
      <section className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-[97px] nav:grid-cols-2 nav:gap-[88px] nav:px-8">
        <div className="relative min-h-[380px] nav:min-h-[520px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={home.groupeImageMain}
            alt=""
            className="absolute left-0 top-0 block h-[78%] w-[72%] object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={home.groupeImageSecondary}
            alt=""
            className="absolute bottom-0 right-0 block h-[52%] w-[52%] border-[10px] border-white object-cover"
          />
          <div className="absolute bottom-6 left-6 flex max-w-[220px] flex-col gap-1 bg-blue px-6.5 py-5.5 text-white">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-pale">Siège</span>
            <span className="text-xl font-bold leading-tight">Coyah, République de Guinée</span>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
            <span className="h-0.5 w-10 bg-blue" />
            Le groupe
          </div>
          <p className="m-0 text-[clamp(21px,2.6vw,34px)] font-medium leading-[1.35] tracking-tight">
            {home.groupeTeaser}
          </p>
          <Link
            href="/groupe"
            className="self-start border-b-2 border-blue pb-1 text-[15px] font-bold text-ink no-underline hover:text-blue"
          >
            Découvrir le groupe
          </Link>
        </div>
      </section>

      {/* Pour qui */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto flex max-w-[1320px] flex-col gap-14 px-5 py-[62px] nav:px-8 nav:py-28">
          <div className="flex max-w-[760px] flex-col gap-4">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-cyan">
              <span className="h-0.5 w-10 bg-cyan" />
              Pour qui
            </div>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight text-white">
              Une plateforme ouverte à ceux qui construisent le numérique guinéen.
            </h2>
          </div>
          <div className="grid gap-px border border-footer-border bg-footer-border nav:grid-cols-4">
            {PUBLICS.map((item) => (
              <Link
                key={item.k}
                href={item.href}
                className="flex min-h-[340px] flex-col gap-4 bg-ink p-7 pb-8 no-underline hover:bg-[#16202F]"
              >
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">{item.k}</span>
                <span className="text-[23px] font-bold leading-[1.25] tracking-tight text-white">{item.t}</span>
                <span className="text-[15px] text-line">{item.d}</span>
                <span className="mt-auto flex items-center gap-2 text-sm font-bold text-white">
                  {item.cta}
                  <span className="text-cyan">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expertises */}
      <section className="bg-bg-light">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 py-[62px] nav:px-8 nav:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
                <span className="h-0.5 w-10 bg-blue" />
                Expertises
              </div>
              <h2 className="m-0 max-w-[640px] text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight">
                Le numérique, de la stratégie à l’exploitation.
              </h2>
            </div>
            <Link href="/expertises" className="text-[15px] font-bold no-underline hover:text-blue">
              Toutes nos expertises →
            </Link>
          </div>
          <div className="grid gap-px border border-border-2 bg-border-2 nav:grid-cols-5">
            {services.map((service, index) => (
              <div
                key={service._id}
                className="flex min-h-[260px] flex-col gap-4.5 bg-white p-7 pb-10 hover:bg-[#FAFCFF]"
              >
                <span className="text-sm font-bold text-blue">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg font-bold leading-snug">{service.title}</span>
                <span className="mt-auto text-[14.5px] text-muted">{service.short}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projets réalisés */}
      <section className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 py-[66px] nav:px-8 nav:py-[120px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
              <span className="h-0.5 w-10 bg-blue" />
              Projets réalisés
            </div>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight">
              Nos références
            </h2>
          </div>
          <Link href="/projets" className="text-[15px] font-bold no-underline hover:text-blue">
            Tous les projets →
          </Link>
        </div>
        <div className="grid gap-6 nav:grid-cols-2">
          {projMain ? (
            <Link
              href={`/projets/${projMain.slug}`}
              className="relative flex min-h-[380px] flex-col justify-end overflow-hidden text-white no-underline hover:opacity-95 nav:min-h-[560px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projMain.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,26,39,0)_35%,rgba(17,26,39,0.88)_100%)]" />
              <span className="absolute left-6 top-6 whitespace-nowrap bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-[0.1em] text-blue">
                Projet phare · {projMain.annee}
              </span>
              <div className="relative flex flex-col gap-3 p-9">
                <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-cyan">
                  {projMain.cat}
                </span>
                <span className="text-[clamp(26px,2.4vw,34px)] font-bold leading-[1.15] tracking-tight">
                  {projMain.title}
                </span>
                <span className="text-[15.5px] text-pale-2">
                  {projMain.client}, {projMain.lieu}
                </span>
              </div>
            </Link>
          ) : null}
          <div className="flex flex-col gap-6">
            {projSide.map((project, index) => (
              <Link
                key={project._id}
                href={`/projets/${project.slug}`}
                className="flex flex-1 flex-wrap bg-bg-light no-underline hover:bg-pale-2"
              >
                <div className="relative min-h-[220px] flex-1 basis-[220px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 basis-[240px] flex-col gap-2.5 p-7">
                  <span className="text-[44px] font-bold leading-none tracking-tight text-blue">
                    0{index + 2}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                    {project.cat} · {project.annee}
                  </span>
                  <span className="text-lg font-bold leading-snug tracking-tight">{project.title}</span>
                  <span className="mt-auto text-sm font-bold text-blue">Voir le projet →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Formations et événements */}
      <section className="bg-blue text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-12 px-5 py-[62px] nav:px-8 nav:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="h-0.5 w-10 bg-white" />
                Formations et événements
              </div>
              <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight">
                Prochaines sessions
              </h2>
            </div>
            <Link href="/formations" className="text-[15px] font-bold text-white no-underline">
              Tout le calendrier →
            </Link>
          </div>
          <div className="flex flex-col">
            {eventsUne.map((event) => (
              <Link
                key={event.slug}
                href={`/formations/${event.slug}`}
                className="flex flex-wrap items-center gap-4 border-t border-white/35 py-7 no-underline hover:bg-blue-row"
              >
                <div className="w-[72px] flex-none leading-none">
                  <span className="block text-[44px] font-bold tracking-tight">{event.day}</span>
                  <span className="mt-1.5 block text-[13px] font-bold tracking-[0.1em]">{event.month}</span>
                </div>
                <div className="flex min-w-0 flex-1 basis-[240px] flex-col gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-pale">
                    {event.type} · {event.duree}
                  </span>
                  <span className="text-xl font-semibold leading-snug">{event.title}</span>
                  <span className="text-sm text-pale-2">
                    {event.lieu} · {event.tarif}
                  </span>
                </div>
                <span className="whitespace-nowrap border border-white/70 px-5 py-2.5 text-sm font-bold">
                  S’inscrire
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Actualités */}
      <section className="mx-auto flex max-w-[1320px] flex-col gap-14 px-5 py-[66px] nav:px-8 nav:py-[120px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
              <span className="h-0.5 w-10 bg-blue" />
              Actualités
            </div>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight">
              Dernières nouvelles
            </h2>
          </div>
          <Link href="/actualites" className="text-[15px] font-bold no-underline hover:text-blue">
            Toutes les actualités →
          </Link>
        </div>
        <div className="grid gap-10 nav:grid-cols-3 nav:gap-8">
          {newsUne.map((item) => (
            <Link
              key={item.slug}
              href={`/actualites/${item.slug}`}
              className="flex flex-col gap-4.5 border-t-2 border-ink pt-5.5 no-underline"
            >
              <span className="text-[13px] text-muted">
                <span className="font-bold text-blue">{item.cat}</span> · {item.date}
              </span>
              <span className="text-xl font-bold leading-snug tracking-tight">{item.title}</span>
              <span className="text-sm font-bold text-ink">Lire →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Le blog technique */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(#1C2738 1px,transparent 1px),linear-gradient(90deg,#1C2738 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 py-[62px] nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-28">
          <div className="flex flex-col gap-5">
            <span className={`${jetbrainsMono.className} text-[15px] text-cyan`}>{"// Blufa Lab"}</span>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight text-white">
              Le blog technique
            </h2>
            <p className="m-0 text-[17px] leading-[1.65] text-line">
              Java, Node.js, architectures et design patterns, expliqués avec du code.
            </p>
            <Link
              href="/blog"
              className="self-start border border-white px-[22px] py-3.5 text-[15px] font-bold text-white no-underline hover:bg-white hover:text-ink"
            >
              Lire le blog →
            </Link>
          </div>
          <div className="flex flex-col">
            {techUne.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="flex flex-col gap-2 border-t border-footer-border py-6 no-underline hover:opacity-85"
              >
                <span className={`${jetbrainsMono.className} text-[13px] text-cyan`}>
                  {techTag(article.cat)} · {article.lecture}
                </span>
                <span className="text-[clamp(19px,1.8vw,22px)] font-bold leading-[1.3] text-white">
                  {article.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pôles de demain */}
      <section className="bg-bg-light">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-[62px] nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-28">
          <div className="flex flex-col gap-4.5">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
              <span className="h-0.5 w-10 bg-blue" />
              Perspectives
            </div>
            <h2 className="m-0 text-[clamp(30px,3vw,40px)] font-bold leading-[1.15] tracking-tight">
              Les pôles de demain
            </h2>
            <p className="m-0 text-base text-muted">{home.polesIntro}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8">
            {home.poles.map((pole) => (
              <div key={pole.title} className="flex flex-col gap-1.5 border-t border-line py-5">
                <span className="text-[17px] font-bold">{pole.title}</span>
                <span className="text-[14.5px] text-muted">{pole.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-light">
        <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-[62px] nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-28">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.16em] text-blue">
              <span className="h-0.5 w-10 bg-blue" />
              Questions fréquentes
            </div>
            <h2 className="m-0 text-[clamp(32px,3.4vw,46px)] font-bold leading-[1.1] tracking-tight">
              Ce que l’on nous demande le plus.
            </h2>
            <NewsletterForm />
          </div>
          <div className="flex flex-col border-b border-border-2">
            {FAQ.map((item) => (
              <details key={item.q} className="border-t border-border-2 py-5.5">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-5 text-lg font-bold leading-[1.35]">
                  {item.q}
                  <span className="flex-none text-[22px] text-blue">+</span>
                </summary>
                <p className="m-0 mt-3.5 max-w-[640px] text-[15.5px] text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function UneCard({
  label,
  title,
  cta,
  href,
  img,
  bg,
  fg,
  accent,
}: {
  label: string;
  title: string;
  cta: string;
  href: string;
  img: string;
  bg: string;
  fg: string;
  accent: string;
}) {
  return (
    <Link
      href={href}
      className={`grid grid-cols-[clamp(88px,22vw,112px)_minmax(0,1fr)] no-underline shadow-[0_24px_48px_-20px_rgba(17,26,39,0.28)] transition-transform hover:-translate-y-1 ${bg} ${fg}`}
    >
      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
      </div>
      <div className="flex flex-col gap-2 p-5.5">
        <span className={`text-[11.5px] font-bold uppercase tracking-[0.12em] ${accent}`}>{label}</span>
        <span className="text-[16.5px] font-bold leading-snug">{title}</span>
        <span className="mt-auto flex items-center gap-2 text-[13.5px] font-bold">
          {cta}
          <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full border-[1.5px] border-current text-xs">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
