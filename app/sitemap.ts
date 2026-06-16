import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/content/site";

const routes = [
  "/",
  "/what-we-can-do-for-you",
  "/ourpartners",
  "/terms-and-conditions",
  "/nanodispensing-and-3d-bioprinting",
  "/bioscaffolder",
  "/nanoplotter",
  "/micro-contact-printer",
  "/b-sys-automation-platform",
  "/microneedle-array",
  "/bioscaffoldervideofullscreen",
  "/nanoplottervideofullscreen",
  "/ucpvideofullscreen",
  "/b-sysvideofullscreen",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2025-11-17");

  return routes.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.includes("videofullscreen") ? 0.5 : 0.8,
  }));
}
