'use client';

import { Instagram, ArrowUpRight } from 'lucide-react';

import { IconoClaureasimple } from './icons/logo-claurea';
import Link from 'next/link';

interface FooterLink {
  name: string;
  href: string;
}

interface FooterPillar {
  index: string;
  title: string;
  desc: string;
}

const NAVIGATION: {
  botanica: FooterLink[];
  comunidad: FooterLink[];
} = {
  botanica: [
    { name: 'Productos', href: '/page/productos' },
    { name: 'Ingredientes', href: '/page/ingredientes' },
    { name: 'Sabiduría ancestral', href: '/page/sabiduria-ancestral' },
    { name: 'Acerca de Claurea', href: '/page/acerca-de' },
  ],
  comunidad: [
    { name: 'Preguntas Frecuentes', href: '/page/preguntas-frecuentes' },
    { name: 'Política de Privacidad', href: '/page/politica-de-privacidad' },
    { name: 'Términos y Condiciones', href: '/page/terminos-y-condiciones' },
  ],
};

const PILLARS: FooterPillar[] = [
  {
    index: '01',
    title: 'Origen Seleccionado',
    desc: 'Ingredientes de origen botánico elegidos con trazabilidad conocida.',
  },
  {
    index: '02',
    title: 'Pureza de Fórmula',
    desc: 'Sin parabenos, siliconas, petrolatos ni fragancias sintéticas.',
  },
  {
    index: '03',
    title: 'Envases Reciclables',
    desc: 'PET reciclable y vidrio ámbar pensados para cuidar cada lote.',
  },
  {
    index: '04',
    title: 'Lotes Pequeños',
    desc: 'La tradición enseña, la ciencia afina en partidas frescas.',
  },
];

/**
 * Pie de página editorial de Claurea (Organic Editorial Luxury).
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contacto"
      className="relative bg-[#1C2B1E] text-[#F7F6F1] border-t border-white/12 selection:bg-[#C8DFC6] selection:text-[#1C2B1E]"
    >
      {/* Línea superior sutil */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8DFC6]/35 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 pt-20 pb-12 md:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16 border-b border-white/12">
          {/* Bloque 1: Identidad y Manifiesto (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* En tu proyecto Next.js puedes colocar aquí <IconoClaureasimple className="h-14 w-auto text-[#C8DFC6]" /> */}
            <Link href="/" className="inline-flex items-baseline gap-1.5 group focus:outline-none"
              aria-label="Claurea Inicio">
              <IconoClaureasimple className="h-40
               w-auto text-[#F7E2D0] hover:text-[#496F3E] transition-all duration-500" />

            </Link>
            <div className="space-y-3">
              <p
                className="text-xl italic text-[#C8DFC6]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Naturaleza en cada gota.
              </p>
              <p className="text-sm leading-relaxed text-[#F7F6F1]/75 max-w-sm">
                Creamos puentes entre la sabiduría de la tierra y tu bienestar
                diario a través de fórmulas botánicas afinadas con química
                limpia.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="https://www.instagram.com/_claurea/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Claurea"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-[#F7F6F1] hover:bg-[#F7F6F1] hover:text-[#1C2B1E] transition-colors duration-300"
              >
                <Instagram className="h-4 w-4 stroke-[1.7]" />
                <span>@_claurea</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>

          {/* Bloque 2: Compromiso Claurea numerado (4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6] mb-6">
              Compromiso Claurea
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="flex items-baseline gap-3.5 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span
                    className="text-xs italic text-[#C8DFC6] shrink-0"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    —
                  </span>
                  <div>
                    <h5 className="text-sm font-medium text-white">
                      {pillar.title}
                    </h5>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#F7F6F1]/65">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bloque 3: Navegación Botánica y Legal (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6] mb-6">
                Botánica
              </h4>
              <ul className="space-y-3.5">
                {NAVIGATION.botanica.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#F7F6F1]/75 hover:text-white inline-flex items-center gap-2 group transition-colors"
                    >
                      <span className="w-0 group-hover:w-2.5 h-px bg-[#C8DFC6] transition-all duration-300" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6] mb-6">
                Conexión
              </h4>
              <ul className="space-y-3.5">
                {NAVIGATION.comunidad.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#F7F6F1]/75 hover:text-white inline-flex items-center gap-2 group transition-colors"
                    >
                      <span className="w-0 group-hover:w-2.5 h-px bg-[#C8DFC6] transition-all duration-300" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Barra inferior: Derechos de autor + Enlaces legales */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F6F1]/65">
          <p>© {currentYear} Claurea. Todos los derechos reservados.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/page/politica-de-privacidad"
              className="hover:text-[#C8DFC6] underline decoration-white/20 underline-offset-4 transition-colors"
            >
              Política de Privacidad
            </Link>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <Link
              href="/page/terminos-y-condiciones"
              className="hover:text-[#C8DFC6] underline decoration-white/20 underline-offset-4 transition-colors"
            >
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}