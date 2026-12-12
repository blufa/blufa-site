import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/api/public";
import { RegistrationCard } from "@/components/content/registration-card";
import { WhatsAppIcon } from "@/components/content/brand-icons";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";
import { EventItem } from "@/lib/types/content";

const MONTHS_ABBR = ["JANV", "FÉVR", "MARS", "AVR", "MAI", "JUIN", "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"];

function eventStartDateIso(event: EventItem): string | undefined {
  const monthIndex = MONTHS_ABBR.indexOf(event.month.replace(".", "").toUpperCase());
  const year = (event.dates.match(/\d{4}/) || [])[0];
  if (monthIndex < 0 || !year) return undefined;
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${event.day.padStart(2, "0")}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  const isFormation = event.type === "Formation";
  return buildMetadata("formations", `/formations/${slug}`, {
    title: `${event.title} | ${isFormation ? "Formation" : "Événement"} à Coyah, Blufa Group`,
    description: `${event.resume} ${event.dates} · ${event.tarif} · ${event.lieu}`,
    image: event.img,
    type: "website",
  });
}

export default async function FormationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const isFormation = event.type === "Formation";
  const startDate = eventStartDateIso(event);
  const price = Number(event.tarif.replace(/\D/g, "")) || 0;
  const offer = { "@type": "Offer", price, priceCurrency: "GNF", availability: "https://schema.org/InStock", url: `${SITE_URL}/formations/${slug}` };
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Formations", `${SITE_URL}/formations`],
    [event.title, `${SITE_URL}/formations/${slug}`],
  ]);
  const eventJsonLd = isFormation
    ? {
        "@type": "Course",
        name: event.title,
        description: event.resume,
        provider: { "@id": `${SITE_URL}/#org` },
        inLanguage: "fr",
        educationalLevel: event.public,
        offers: offer,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "onsite",
          startDate,
          location: {
            "@type": "Place",
            name: event.lieu,
            address: { "@type": "PostalAddress", addressLocality: "Coyah", addressCountry: "GN" },
          },
          courseWorkload: event.duree,
        },
      }
    : {
        "@type": "Event",
        name: event.title,
        description: event.resume,
        startDate,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: event.lieu, address: { "@type": "PostalAddress", addressCountry: "GN" } },
        image: event.img,
        organizer: { "@id": `${SITE_URL}/#org` },
        offers: offer,
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb, eventJsonLd]) }}
      />
      <section className="relative overflow-hidden bg-blue text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={event.img} alt="" className="absolute inset-0 block h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,82,204,0.97)_0%,rgba(0,104,255,0.9)_45%,rgba(0,104,255,0.35)_100%)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/mark-white.png"
          alt=""
          className="pointer-events-none absolute -bottom-[220px] -right-[140px] block h-[560px] w-[560px] opacity-[0.14]"
        />
        <div className="relative mx-auto flex min-h-[340px] max-w-[1320px] flex-col justify-end gap-5 px-5 py-12 nav:min-h-[480px] nav:px-8 nav:py-24">
          <span className="flex flex-wrap gap-2 text-[13px] text-pale">
            <Link href="/" className="text-pale no-underline hover:text-white">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/formations" className="text-pale no-underline hover:text-white">
              Formations et événements
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{event.type}</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-white px-2.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-blue">
              {event.type}
            </span>
            <span className="text-[15px] font-semibold">
              {event.dates} · {event.duree}
            </span>
          </div>
          <h1 className="m-0 max-w-[1000px] text-[clamp(32px,5vw,62px)] font-bold leading-[1.05] tracking-tight text-white">
            {event.title}
          </h1>
          <p className="m-0 max-w-[720px] text-[clamp(17px,2vw,19px)] text-white">{event.resume}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#inscription"
              className="bg-white px-7 py-4 text-[15px] font-bold text-blue no-underline hover:bg-ink hover:text-white"
            >
              S’inscrire maintenant
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${event.title} · ${event.dates}`)}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 border border-white px-6 py-[15px] text-[15px] font-bold text-white no-underline hover:bg-white hover:text-blue"
            >
              <WhatsAppIcon />
              Partager sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] items-start gap-16 px-5 py-9 nav:grid-cols-2 nav:gap-18 nav:px-8 nav:py-16">
        <div className="flex flex-col gap-14">
          {event.objectifs.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h2 className="m-0 text-2xl font-bold tracking-tight">Objectifs</h2>
              <div className="flex flex-col">
                {event.objectifs.map((objectif) => (
                  <div
                    key={objectif}
                    className="grid grid-cols-[28px_1fr] gap-2 border-t border-border py-3.5 text-[16.5px]"
                  >
                    <span className="font-bold text-blue">—</span>
                    <span>{objectif}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {event.programme.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h2 className="m-0 text-2xl font-bold tracking-tight">
                {event.type === "Formation" ? "Programme" : "Déroulé"}
              </h2>
              <div className="flex flex-col">
                {event.programme.map((step, index) => (
                  <div
                    key={step}
                    className="grid grid-cols-[44px_1fr] gap-2 border-t border-border py-4 text-[16.5px]"
                  >
                    <span className="pt-0.5 text-sm font-bold text-blue">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          <div className="flex flex-col gap-3">
            <h2 className="m-0 text-2xl font-bold tracking-tight">Public et prérequis</h2>
            <p className="m-0 text-[16.5px] text-muted">{event.public}</p>
          </div>
        </div>

        <div id="inscription" className="nav:sticky nav:top-[110px]">
          <RegistrationCard event={event} />
        </div>
      </section>
    </>
  );
}
