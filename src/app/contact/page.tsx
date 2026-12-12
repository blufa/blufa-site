import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/content/contact-form";
import { Placeholder } from "@/components/content/placeholder";
import { getSiteContent, toAssetUrl } from "@/lib/api/public";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("contact", "/contact");

export default async function ContactPage() {
  const { contact } = await getSiteContent();
  const addressLines = contact.address.split("\n");
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Contact", `${SITE_URL}/contact`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <PageHero
        crumb="Contact"
        title={contact.heroTitle}
        description={contact.heroDescription}
        img={contact.heroImage}
      />

      <section className="mx-auto grid max-w-[1320px] gap-16 px-5 py-11 nav:grid-cols-2 nav:gap-20 nav:px-8 nav:py-20">
        <div className="flex flex-col gap-7">
          <p className="m-0 text-lg text-muted">{contact.intro}</p>
          <div className="flex flex-col">
            <div className="flex flex-col gap-0.5 border-t border-border py-4.5">
              <span className="text-[13px] text-muted">Téléphone / WhatsApp</span>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-lg font-bold text-ink">
                {contact.phone}
              </a>
            </div>
            <div className="flex flex-col gap-0.5 border-t border-border py-4.5">
              <span className="text-[13px] text-muted">E-mail</span>
              <a href={`mailto:${contact.email}`} className="text-lg font-bold text-ink">
                {contact.email}
              </a>
            </div>
            <div className="flex flex-col gap-0.5 border-y border-border py-4.5">
              <span className="text-[13px] text-muted">Siège social</span>
              <span className="text-lg font-bold">
                {addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < addressLines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </span>
            </div>
          </div>
          {contact.mapImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={toAssetUrl(contact.mapImage)}
              alt="Carte : siège social"
              className="h-[180px] w-full object-cover nav:h-[260px]"
            />
          ) : (
            <Placeholder label="Capture de carte : Somayah, Coyah" className="h-[180px] nav:h-[260px]" />
          )}
        </div>
        <ContactForm />
      </section>
    </>
  );
}
