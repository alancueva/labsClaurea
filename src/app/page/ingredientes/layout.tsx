import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Ingredientes botánicos, aceites y esencias",
  description:
    "Conoce ingredientes como ricino, jojoba y romero: su origen, propiedades y el papel que cumplen en las fórmulas Claurea.",
  path: "/page/aceites-y-esencias",
});

export default function AceitesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
