"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/content/brand-icons";
import { ContactContent } from "@/lib/types/content";

const NAV = [
  { label: "Le Groupe", href: "/groupe" },
  { label: "Expertises", href: "/expertises" },
  { label: "Projets", href: "/projets" },
  { label: "Formations", href: "/formations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Blog tech", href: "/blog" },
];

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3300";

export function SiteHeader({ contact }: { contact: ContactContent }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white">
      <div className="hidden bg-ink text-[12.5px] text-line nav:block">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-8 py-2">
          <span>Blufa Group SARLU · Coyah, République de Guinée</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/carrieres" className="text-line hover:text-white">
              Carrières
            </Link>
            <Link href="/contact" className="text-line hover:text-white">
              Contact
            </Link>
            <a href={ADMIN_URL} className="text-line hover:text-white">
              Espace admin
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-line hover:text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[84px] max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-4 nav:px-8">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-full.png" alt="Blufa Group" className="block h-9 w-auto nav:h-[46px]" />
        </Link>

        <nav className="hidden flex-1 flex-wrap items-center justify-end gap-1.5 nav:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border-b-2 px-3 py-2 text-[15px] font-semibold no-underline hover:text-blue ${
                isActive(item.href) ? "border-blue text-blue" : "border-transparent text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-3.5 bg-ink px-[22px] py-3 text-sm font-semibold text-white no-underline hover:bg-blue"
          >
            Nous contacter
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setMobileOpen(true)}
          className="flex h-12 w-12 items-center justify-center border border-border nav:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="flex flex-col border-t border-border bg-white px-5 pb-6 pt-2">
          <div className="flex justify-end py-2">
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {[...NAV, { label: "Carrières", href: "/carrieres" }, { label: "Espace admin", href: ADMIN_URL }].map(
            (item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between border-b border-border py-4 text-lg font-semibold no-underline ${
                  isActive(item.href) ? "text-blue" : "text-ink"
                }`}
              >
                {item.label}
                <span className="text-blue">→</span>
              </Link>
            ),
          )}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 bg-blue p-4 text-center text-base font-semibold text-white no-underline"
          >
            Nous contacter
          </Link>
        </div>
      ) : null}
    </header>
  );
}
