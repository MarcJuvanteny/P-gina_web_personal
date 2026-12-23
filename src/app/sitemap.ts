import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

/** One-page site: the home page and the CV. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/MJuvanteny_CV.pdf`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
