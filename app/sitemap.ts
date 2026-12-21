import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

const routes = [
  "",
  "/a-propos",
  "/expertises",
  "/secteurs",
  "/projets",
  "/ingenierie-financement",
  "/developpement-durable",
  "/actualites",
  "/partenaires",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}