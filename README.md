# Claurea


Este es un proyecto Next.js inicializado con `create-next-app`.

## 🚀 Sobre el Proyecto

> **TODO:** Emprendimiento de productos naturales

## ✨ Características

- **Framework:** Construido con Next.js 16 (App Router).
- **Estilos:** Utiliza Tailwind CSS 4 para un diseño moderno y rápido.
- **Iconos:** Integración con Lucide React.
- **Tipado:** Construido con TypeScript para mayor seguridad y escalabilidad.
- **Analíticas:** Preparado con Vercel Analytics.

## 🛠️ Tecnologías

- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript
- Lucide React

## 🏁 Empezando

Primero, ejecuta el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
# o
bun dev
```

## SEO y despliegue

El App Router genera `/robots.txt` y `/sitemap.xml` desde `src/app/robots.ts`
y `src/app/sitemap.ts`. En producción, configura `NEXT_PUBLIC_SITE_URL` con
el dominio canónico del sitio (por ejemplo, `https://claurea.pe`). Si no se
define, se usa `https://labs-claurea.vercel.app`.

El sitemap incluye únicamente las páginas y productos existentes. No se
declaran dirección ni coordenadas comerciales: añádelas al SEO local solo
cuando la ubicación y el área de atención estén confirmadas.
