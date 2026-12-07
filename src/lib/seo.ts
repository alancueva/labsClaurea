import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://labs-claurea.vercel.app"
).replace(/\/+$/, "");

export const absoluteUrl = (path: string) =>
  new URL(path, `${SITE_URL}/`).toString();

const DEFAULT_SOCIAL_IMAGE = "/logo_perfil_claurea.png";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | Claurea`;
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: absoluteUrl(path),
      siteName: "Claurea",
      locale: "es_PE",
      type: "website",
      images: [{ url: imageUrl, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
}

export const PRODUCT_SEO_PAGES = [
  {
    slug: "balsamo-labial",
    title: "Bálsamo labial natural reparador",
    description:
      "Bálsamo labial con manteca de cacao, vitamina E y glicerina vegetal para hidratar y proteger los labios. Conoce la fórmula Claurea en Perú.",
    image: "/productos/lipcare.png",
  },
  {
    slug: "serum-pestanas-cejas",
    title: "Sérum natural para pestañas y cejas",
    description:
      "Sérum para pestañas y cejas con aceites de ricino, jojoba y romero. Nutre y acondiciona tu mirada con la fórmula botánica de Claurea.",
    image: "/productos/hidratalash.png",
  },
  {
    slug: "serum-reparador-capilar",
    title: "Sérum capilar natural reparador",
    description:
      "Sérum capilar con ricino, jojoba, romero y vitamina E para cuidar el cuero cabelludo y aportar brillo al cabello. Descubre Claurea en Perú.",
    image: "/productos/bioserum-capilar.png",
  },
] as const;
