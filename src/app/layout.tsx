import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar3";
import Footer from "@/components/footer";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Claurea",
    template: "%s | Claurea",
  },
  description:
    "Descubre cosmética natural para labios, pestañas y cabello. Fórmulas botánicas de Claurea con ingredientes como cacao, ricino y jojoba.",
  keywords: [
    "cosmética natural en Perú",
    "bálsamo labial natural",
    "sérum para pestañas y cejas",
    "sérum capilar natural",
    "cuidado de labios",
    "ingredientes botánicos",
  ],
  authors: [{ name: "Claurea" }],
  creator: "Claurea",
  publisher: "Claurea",
  category: "beauty",
  openGraph: {
    siteName: "Claurea",
    images: [
      {
        url: "/logo_perfil_claurea.png",
        alt: "Claurea - Cosmética Natural y Vegana",
      },
    ],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo_perfil_claurea.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Claurea",
              url: SITE_URL,
              logo: absoluteUrl("/logo_perfil_claurea.png"),
              sameAs: ["https://www.instagram.com/_claurea/"],
            }),
          }}
        />
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
