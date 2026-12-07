import type { Metadata } from "next";
import { createPageMetadata, PRODUCT_SEO_PAGES } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SEO_PAGES.map(({ slug }) => ({ id: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_SEO_PAGES.find(({ slug }) => slug === id);

  if (!product) {
    return {
      title: "Producto no encontrado",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: product.title,
    description: product.description,
    path: `/page/productos/${product.slug}`,
    image: product.image,
  });
}

export default function ProductLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
