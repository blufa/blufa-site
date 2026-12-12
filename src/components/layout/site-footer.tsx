import Link from "next/link";
import { getSiteContent, listEvents } from "@/lib/api/public";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from "@/components/content/brand-icons";

export async function SiteFooter() {
  const [events, content] = await Promise.all([listEvents().catch(() => []), getSiteContent()]);
  const footEvents = events.slice(0, 3);
  const { footer, contact } = content;
  const addressLines = contact.address.split("\n");

  return (
    <footer className="relative overflow-hidden bg-ink text-line">
      <img
        src="/assets/mark-white.png"
        alt=""
        className="pointer-events-none absolute -right-[180px] -top-[180px] block h-[620px] w-[620px] opacity-[0.04]"
      />
      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-14 px-5 pb-8 pt-14 nav:px-8 nav:pt-24">
        <div className="grid gap-12 nav:grid-cols-2 nav:gap-20">
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-full-white.png" alt="Blufa Group" className="block h-[52px] w-auto self-start" />
            <h2 className="m-0 max-w-[520px] text-[clamp(26px,3vw,38px)] font-bold leading-[1.15] tracking-tight text-white">
              {footer.ctaTitle}
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-blue px-[26px] py-[15px] text-[15px] font-bold text-white no-underline hover:bg-white hover:text-blue"
              >
                Nous contacter
              </Link>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 border border-footer-border px-[22px] py-3.5 text-[15px] font-bold text-white no-underline hover:border-white"
              >
                <WhatsAppIcon />
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Prochaines formations
              </span>
              <Link href="/formations" className="text-sm font-bold text-cyan no-underline hover:text-white">
                Tout le calendrier →
              </Link>
            </div>
            {footEvents.map((event) => (
              <Link
                key={event.slug}
                href={`/formations/${event.slug}`}
                className="flex items-center gap-4.5 border-t border-footer-border py-4 no-underline hover:bg-[#16202F]"
              >
                <div className="flex w-[58px] flex-none flex-col items-center bg-blue py-2 leading-none text-white">
                  <span className="text-[22px] font-bold">{event.day}</span>
                  <span className="mt-1 text-[10.5px] font-bold tracking-[0.08em]">{event.month}</span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] font-semibold leading-[1.35] text-white">{event.title}</span>
                  <span className="text-[13px]">
                    {event.type} · {event.tarif}
                  </span>
                </div>
                <span className="text-lg text-cyan">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-footer-border pt-12 nav:grid-cols-4">
          <div className="flex flex-col gap-3 text-[14.5px]">
            <span className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">Le groupe</span>
            <Link href="/groupe" className="self-start no-underline hover:text-white">
              Présentation
            </Link>
            <Link href="/expertises" className="self-start no-underline hover:text-white">
              Expertises
            </Link>
            <Link href="/projets" className="self-start no-underline hover:text-white">
              Projets réalisés
            </Link>
            <Link href="/actualites" className="self-start no-underline hover:text-white">
              Actualités
            </Link>
            <Link href="/blog" className="self-start no-underline hover:text-white">
              Blog tech
            </Link>
            <Link href="/carrieres" className="self-start no-underline hover:text-white">
              Carrières
            </Link>
          </div>
          <div className="flex flex-col gap-3 text-[14.5px]">
            <span className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">Formations</span>
            <Link href="/formations" className="self-start no-underline hover:text-white">
              Calendrier complet
            </Link>
            <Link href="/formations?type=Formation" className="self-start no-underline hover:text-white">
              Formations
            </Link>
            <Link href="/formations?type=Événement" className="self-start no-underline hover:text-white">
              Conférences et événements
            </Link>
            <span>Paiement : Orange Money, MTN MoMo, virement</span>
          </div>
          <div className="flex flex-col gap-3 text-[14.5px]">
            <span className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">Contact</span>
            <span>
              {addressLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < addressLines.length - 1 ? <br /> : null}
                </span>
              ))}
            </span>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="self-start text-line no-underline hover:text-white"
            >
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="self-start text-line no-underline hover:text-white">
              {contact.email}
            </a>
          </div>
          <div className="flex flex-col gap-3 text-[14.5px]">
            <span className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">Suivez-nous</span>
            <div className="flex gap-2.5">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center border border-footer-border text-white hover:border-blue hover:bg-blue"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center border border-footer-border text-white hover:border-blue hover:bg-blue"
              >
                <LinkedInIcon />
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center border border-footer-border text-white hover:border-blue hover:bg-blue"
              >
                <WhatsAppIcon />
              </a>
            </div>
            <span className="text-[13px]">Annonces des sessions et inscriptions en priorité.</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-footer-border pt-6 text-[13px] text-footer-muted">
          <span>{footer.legalLine}</span>
          <span className="flex flex-wrap gap-5">
            <a href="/sitemap.xml" className="text-footer-muted no-underline hover:text-white">
              Plan du site
            </a>
            <a href="/llms.txt" className="text-footer-muted no-underline hover:text-white">
              À propos (IA)
            </a>
            <span>© 2026 Blufa Group. Tous droits réservés.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
