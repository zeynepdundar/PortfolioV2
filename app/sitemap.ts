// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://zeynepdundar.me/",
      lastModified: new Date(),
    },
  ];
}
