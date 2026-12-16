import type { Metadata } from "next";

/** Facts about the site that metadata, the sitemap and structured data share. */
export const SITE = {
  url: "https://zeynepdundar.me",
  name: "Zeynep Dündar",
  role: "Frontend & Full-Stack Engineer",
  email: "dundarzey@gmail.com",
  github: "https://github.com/zeynepdundar",
  linkedin: "https://www.linkedin.com/in/zeynep-dundar/",
  /** The default link-preview image, drawn by app/og/route.tsx. */
  ogImage: { url: "/og", width: 1200, height: 630, alt: "Zeynep Dündar, software engineer" },
} as const;

/**
 * Title, description, canonical address and link previews for one page.
 * Open Graph is replaced, not merged, between layouts and pages in Next.js,
 * so each page gets the whole set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = SITE.ogImage,
}: {
  /** Page name; the layout's template adds " · Zeynep Dündar". Omit on the home page. */
  title?: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const fullTitle = title ? `${title} · ${SITE.name}` : `${SITE.name} · ${SITE.role}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
