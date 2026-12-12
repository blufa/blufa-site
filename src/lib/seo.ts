import type { Metadata } from "next";

export const SITE_URL = "https://www.blufagroup.com";

export const PAGE_META = {
  accueil: {
    title: "Blufa Group | Logiciels, conseil et formation numérique en Guinée",
    description:
      "Blufa Group, société guinéenne basée à Coyah : développement logiciel, ERP, infrastructures, conseil, formation et marchés publics. Innover. Développer. Connecter.",
  },
  groupe: {
    title: "Le groupe | Blufa Group, entreprise numérique guinéenne",
    description:
      "Présentation de Blufa Group SARLU : fondée par un ingénieur informaticien, société numérique de Coyah qui prépare de nouveaux pôles agriculture, élevage et énergie.",
  },
  expertises: {
    title: "Expertises numériques | Blufa Group Guinée",
    description:
      "Ingénierie logicielle, ERP, conseil en transformation digitale, cloud, réseaux, équipements, formation et marchés publics en Guinée.",
  },
  projets: {
    title: "Projets réalisés | Blufa Group",
    description:
      "Références de Blufa Group : plateformes de gestion, infrastructures, applications mobiles, audits et formations pour clients publics et privés en Guinée.",
  },
  formations: {
    title: "Formations et événements à Coyah | Blufa Group",
    description:
      "Calendrier des formations (développement web, réseaux, Power BI, gestion de projet) et événements numériques de Blufa Group. Inscription en ligne.",
  },
  actualites: {
    title: "Actualités | Blufa Group",
    description: "Projets, formations, événements et annonces de Blufa Group, entreprise numérique guinéenne.",
  },
  blog: {
    title: "Blufa Lab, le blog technique | Java, Node.js, architecture",
    description:
      "Articles techniques de Blufa Group : Java, Node.js, architecture logicielle et design patterns, avec exemples de code.",
  },
  carrieres: {
    title: "Carrières | Rejoindre Blufa Group",
    description: "Développeurs, techniciens réseaux et formateurs : candidatez chez Blufa Group, Coyah, Guinée.",
  },
  contact: {
    title: "Contact et devis | Blufa Group",
    description:
      "Devis, appel d’offres, partenariat ou formation : contactez Blufa Group à Coyah. Réponse sous 48 heures ouvrées.",
  },
} as const;

export function buildMetadata(
  key: keyof typeof PAGE_META,
  path: string,
  overrides?: { title?: string; description?: string; image?: string; type?: "website" | "article" },
): Metadata {
  const base = PAGE_META[key];
  const title = overrides?.title ?? base.title;
  const description = (overrides?.description ?? base.description).replace(/\s+/g, " ").trim().slice(0, 300);
  const url = `${SITE_URL}${path}`;
  const image = overrides?.image ?? `${SITE_URL}/assets/logo-full.png`;
  const type = overrides?.type ?? "website";

  return {
    title,
    description,
    alternates: { canonical: url, languages: { fr: url, "x-default": url } },
    openGraph: { title, description, url, siteName: "Blufa Group", locale: "fr_GN", type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const ORG_JSON_LD = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE_URL}/#org`,
  name: "Blufa Group",
  legalName: "BLUFA GROUP SARLU",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/logo-full.png`,
  image: `${SITE_URL}/assets/logo-full.png`,
  slogan: "Innover. Développer. Connecter.",
  description: PAGE_META.accueil.description,
  telephone: "+224614324299",
  email: "jeccam38@gmail.com",
  areaServed: "GN",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Quartier Somayah",
    addressLocality: "Coyah",
    addressCountry: "GN",
  },
  knowsAbout: [
    "Développement logiciel",
    "ERP",
    "Transformation digitale",
    "Cybersécurité",
    "Cloud",
    "Réseaux informatiques",
    "Formation professionnelle",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+224614324299",
    contactType: "customer service",
    availableLanguage: ["fr"],
  },
};

export const SITE_JSON_LD = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  url: `${SITE_URL}/`,
  name: "Blufa Group",
  inLanguage: "fr",
  publisher: { "@id": `${SITE_URL}/#org` },
};

export function breadcrumbJsonLd(crumbs: Array<[name: string, url: string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

export function jsonLdScript(graph: Array<object | null | undefined>): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph.filter(Boolean) }).replace(
    /</g,
    "\\u003c",
  );
}
