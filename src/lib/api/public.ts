import {
  EventItem,
  NewsItem,
  Project,
  RegistrationResult,
  ServiceItem,
  SiteContent,
  TechArticle,
} from "@/lib/types/content";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8090";

const REVALIDATE_SECONDS = 60;

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`Échec de la requête ${path} (${res.status})`);
  return res.json() as Promise<T>;
}

export function getSiteContent(): Promise<SiteContent> {
  return getJson<SiteContent>("/public/site-content");
}

export function listTechArticles(): Promise<TechArticle[]> {
  return getJson<TechArticle[]>("/public/tech-articles");
}

export async function getTechArticle(slug: string): Promise<TechArticle | null> {
  const res = await fetch(`${BASE_URL}/public/tech-articles/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête tech-articles/${slug} (${res.status})`);
  return res.json() as Promise<TechArticle>;
}

export function toAssetUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${BASE_URL}${path}`;
}

export function listServices(): Promise<ServiceItem[]> {
  return getJson<ServiceItem[]>("/public/services");
}

export function listEvents(): Promise<EventItem[]> {
  return getJson<EventItem[]>("/public/events");
}

export async function getEvent(slug: string): Promise<EventItem | null> {
  const res = await fetch(`${BASE_URL}/public/events/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête events/${slug} (${res.status})`);
  return res.json() as Promise<EventItem>;
}

export function listProjects(): Promise<Project[]> {
  return getJson<Project[]>("/public/projects");
}

export async function getProject(slug: string): Promise<Project | null> {
  const res = await fetch(`${BASE_URL}/public/projects/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête projects/${slug} (${res.status})`);
  return res.json() as Promise<Project>;
}

export function listNews(): Promise<NewsItem[]> {
  return getJson<NewsItem[]>("/public/news");
}

export async function getNews(slug: string): Promise<NewsItem | null> {
  const res = await fetch(`${BASE_URL}/public/news/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête news/${slug} (${res.status})`);
  return res.json() as Promise<NewsItem>;
}

export async function submitRegistration(
  eventSlug: string,
  input: { nom: string; prenom: string; tel: string; email?: string; org?: string; paiement?: string },
): Promise<RegistrationResult> {
  const res = await fetch(`${BASE_URL}/public/events/${eventSlug}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Échec de l'inscription");
  return res.json() as Promise<RegistrationResult>;
}

export async function subscribeNewsletter(email: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/public/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Échec de l'abonnement");
}

export async function submitContact(input: {
  nom: string;
  entreprise?: string;
  contact: string;
  objet?: string;
  message: string;
}): Promise<void> {
  const res = await fetch(`${BASE_URL}/public/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Échec de l'envoi du message");
}

export async function submitApplication(formData: FormData): Promise<void> {
  const res = await fetch(`${BASE_URL}/public/careers`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Échec de l'envoi de la candidature");
}
