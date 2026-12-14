import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://byronuni.github.io/SilverCalc";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/codes/",
    "/pity-calculator/",
    "/stamina-timer/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route === "/" ? "/" : route}`,
    lastModified: new Date("2026-12-14"),
    changeFrequency: route === "/codes/" ? "daily" : "weekly",
    priority: route === "/" ? 1.0 : route === "/codes/" ? 0.95 : 0.85,
  }));
}
