import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Preguntas frecuentes sobre cosmética natural",
  description:
    "Resuelve tus dudas sobre los ingredientes, el uso y el cuidado de los productos botánicos de Claurea.",
  path: "/page/preguntas-frecuentes",
});

export default function PreguntasFrecuentesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
