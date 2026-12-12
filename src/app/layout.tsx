import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import { getSiteContent } from "@/lib/api/public";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { buildMetadata, jsonLdScript, ORG_JSON_LD, SITE_JSON_LD, SITE_URL } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata("accueil", "/"),
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  icons: { icon: "/assets/mark-blue.png", apple: "/assets/mark-blue.png" },
  manifest: "/site.webmanifest",
  other: { "geo.region": "GN-CY", "geo.placename": "Coyah, Guinée" },
};

export const viewport: Viewport = {
  themeColor: "#0068FF",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();

  return (
    <html lang="fr">
      <body className={`${montserrat.variable} flex min-h-screen flex-col`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript([ORG_JSON_LD, SITE_JSON_LD]) }}
        />
        <SiteHeader contact={content.contact} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
