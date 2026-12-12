import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sabiduria ancestral: el origen de nuestros aceites y esencias",
  description:
    "Descubre la historia de los aceites y esencias que usamos en nuestros productos, desde el antiguo Egipto hasta la actualidad.",
  path: "/page/sabiduria-ancestral",
});

export default function SabiduriaAncestralLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
