import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

const baseUrl = site.url.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/club", priority: 0.8 },
    { path: "/academia", priority: 0.9 },
    { path: "/galeria", priority: 0.6 },
    { path: "/contacto", priority: 0.8 },
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));
}
