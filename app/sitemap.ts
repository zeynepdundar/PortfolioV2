import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE } from "@/lib/site";

/** Every page, case studies included (read from the project data, so new ones appear on their own). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects", "/about", "/contact"];
  const caseStudies = projects
    .filter((p) => typeof p.slug === "string")
    .map((p) => `/projects/${p.slug}`);
  return [...pages, ...caseStudies].map((path) => ({ url: `${SITE.url}${path === "/" ? "" : path}` }));
}
