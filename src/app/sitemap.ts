import type { MetadataRoute } from "next";
import { absoluteUrl, PRODUCT_SEO_PAGES } from "@/lib/seo";

const PUBLIC_PAGES = [
  { path: "/", priority: 1 },
  { path: "/page/productos", priority: 0.9 },
  { path: "/page/acerca-de", priority: 0.6 },
  { path: "/page/aceites-y-esencias", priority: 0.6 },
  { path: "/page/preguntas-frecuentes", priority: 0.5 },
  { path: "/page/politica-de-privacidad", priority: 0.2 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = PUBLIC_PAGES.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority,
  }));
  const productPages = PRODUCT_SEO_PAGES.map((product) => ({
    url: absoluteUrl(`/page/productos/${product.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [absoluteUrl(product.image)],
  }));

  return [...staticPages, ...productPages];
}
