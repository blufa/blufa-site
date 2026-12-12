import type { MetadataRoute } from "next";
import { listEvents, listNews, listProjects, listTechArticles } from "@/lib/api/public";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/groupe", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/expertises", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/projets", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/formations", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/actualites", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/carrieres", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, events, news, techArticles] = await Promise.all([
    listProjects(),
    listEvents(),
    listNews(),
    listTechArticles(),
  ]);

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${SITE_URL}/projets/${project.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const eventEntries = events.map((event) => ({
    url: `${SITE_URL}/formations/${event.slug}`,
    lastModified: event.startDate,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const newsEntries = news.map((item) => ({
    url: `${SITE_URL}/actualites/${item.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const techEntries = techArticles.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...projectEntries, ...eventEntries, ...newsEntries, ...techEntries];
}
