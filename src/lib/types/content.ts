export interface ServiceItem {
  _id: string;
  title: string;
  short: string;
  text: string;
  order: number;
}

export type EventType = "Formation" | "Événement";

export interface EventItem {
  _id: string;
  slug: string;
  type: EventType;
  title: string;
  startDate: string;
  day: string;
  month: string;
  dates: string;
  horaires: string;
  lieu: string;
  duree: string;
  tarif: string;
  places: number;
  resume: string;
  objectifs: string[];
  programme: string[];
  public: string;
  img: string;
  credit?: string;
  href?: string;
  inscrits: number;
  placesRestantes: number;
}

export interface Project {
  _id: string;
  slug: string;
  img: string;
  credit?: string;
  href?: string;
  title: string;
  cat: string;
  client: string;
  lieu: string;
  annee: string;
  contexte: string;
  solution: string;
  resultat: string;
  order: number;
}

export interface NewsItem {
  _id: string;
  slug: string;
  img: string;
  credit?: string;
  href?: string;
  title: string;
  cat: string;
  date: string;
  body: string[];
  order: number;
}

export interface TechBlock {
  t: "p" | "h" | "code";
  v: string;
  lang?: string;
  file?: string;
}

export interface TechArticle {
  _id: string;
  slug: string;
  img: string;
  credit?: string;
  href?: string;
  title: string;
  cat: string;
  niveau: string;
  date: string;
  lecture: string;
  chapo: string;
  blocks: TechBlock[];
  order: number;
}

export interface RegistrationResult {
  ref: string;
  nom: string;
  prenom: string;
  tel: string;
  paiement: string;
  titre: string;
}

export interface PoleItem {
  title: string;
  description: string;
}

export interface LegalRow {
  label: string;
  value: string;
}

export interface DirectionInfo {
  nom: string;
  titre: string;
  sousTitre: string;
  photoUrl: string | null;
}

export interface HomeContent {
  heroKicker: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  heroImage: string;
  groupeTeaser: string;
  groupeImageMain: string;
  groupeImageSecondary: string;
  polesIntro: string;
  poles: PoleItem[];
}

export interface GroupeContent {
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  introImage: string;
  mission: string;
  vision: string;
  devise: string;
  direction: DirectionInfo;
  legal: LegalRow[];
}

export interface HeroOnlyContent {
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
}

export interface CarrieresContent extends HeroOnlyContent {
  intro: string;
  email: string;
}

export interface ContactContent extends HeroOnlyContent {
  intro: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapImage: string;
}

export interface FooterContent {
  ctaTitle: string;
  legalLine: string;
}

export interface SiteContent {
  home: HomeContent;
  groupe: GroupeContent;
  expertises: HeroOnlyContent;
  carrieres: CarrieresContent;
  contact: ContactContent;
  formations: HeroOnlyContent;
  actualites: HeroOnlyContent;
  projets: HeroOnlyContent;
  footer: FooterContent;
}
