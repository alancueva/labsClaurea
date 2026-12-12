'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

// En tu proyecto Next.js local puedes descomentar Link si prefieres navegación SPA:
// import Link from 'next/link';

interface Milestone {
  date: string;
  title: string;
  detail: string;
}

const BRAND_MILESTONES: Milestone[] = [
  {
    date: 'Enero 2023',
    title: 'La Primera Fórmula',
    detail:
      'En una mesa pequeña y con fundamentos de Química, nace el primer bálsamo labial puro, libre de petrolatos y aditivos ocultos.',
  },
  {
    date: 'Diciembre 2024',
    title: 'Nace Claurea',
    detail:
      'El proyecto toma identidad propia y se expande con el Sérum Fortalecedor para pestañas y cejas, formulado con aceites prensados en frío.',
  },
  {
    date: 'Hoy',
    title: 'Apotecario Botánico Limpio',
    detail:
      'Producción en lotes pequeños frescos con trazabilidad completa, llevando rigor científico y cuidado consciente a cada rutina diaria.',
  },
];

export default function AcercaDe() {
  // En tu proyecto Next.js local puedes cambiar esta ruta a '/productos-juntos.png'
  const studioImageUrl =
    '/productos-juntos.png';

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. HERO EDITORIAL DE MARCA
      ===================================================================== */}
      <header className="pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                Claurea · Belleza Consciente
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Donde la química y la naturaleza encuentran su{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  equilibrio.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#243527]/80 max-w-md leading-relaxed">
              Fundada bajo la premisa de que el cuidado personal debe ser puro,
              transparente y profundamente respetuoso con nuestra piel.
            </p>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. NUESTRA HISTORIA + LÍNEA DE TIEMPO EDITORIAL
      ===================================================================== */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Columna Izquierda: Relato Personal (7 columnas) */}
            <div className="lg:col-span-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                El Origen
              </span>

              <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#162218] leading-[1.12]">
                Una extensión de tu piel, nunca una{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  máscara.
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-base sm:text-lg text-[#243527]/85 leading-relaxed max-w-2xl">
                <p>
                  Claurea nació de una pasión personal que tomó forma en{' '}
                  <strong className="font-semibold text-[#162218]">
                    enero de 2023
                  </strong>
                  , cuando me propuse crear un bálsamo labial que fuera más que
                  un producto: algo sencillo, puro y confiable.
                </p>

                <p>
                  Con mis conocimientos en{' '}
                  <strong className="font-semibold text-[#162218]">
                    Química
                  </strong>
                  , formulé una mezcla equilibrada de ingredientes naturales
                  que hidratan y protegen los labios a profundidad, sin químicos
                  raros ni complicaciones. Ese bálsamo fue el primer paso de un
                  sueño: ofrecer cuidado que se sienta como una extensión de tu
                  piel.
                </p>

                <p>
                  En{' '}
                  <strong className="font-semibold text-[#162218]">
                    diciembre de 2024
                  </strong>
                  , ese sueño creció y se convirtió en{' '}
                  <strong className="font-semibold text-[#162218]">
                    Claurea
                  </strong>
                  . Al bálsamo se sumó un sérum fortalecedor para pestañas y
                  cejas, creado con aceites naturales para nutrir, revitalizar y
                  realzar la mirada de forma práctica y vegana.
                </p>
              </div>
            </div>

            {/* Columna Derecha: Fotografía Sin Marcos Pesados (5 columnas) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl bg-[#EAE8DF] shadow-[0_24px_60px_rgba(28,43,30,0.12)] group">
                <img
                  src={studioImageUrl}
                  alt="Proceso de formulación botánica de Claurea"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#F7F6F1]/90 backdrop-blur-md px-4 py-3 border border-white/60">
                  <p className="text-xs font-medium text-[#1C2B1E]">
                    Formulación artesanal de grado químico · Lotes frescos
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cronología Horizontal Editorial */}
          <div className="mt-20 pt-14 border-t border-[#1C2B1E]/15 grid grid-cols-1 md:grid-cols-3 gap-10">
            {BRAND_MILESTONES.map((item, idx) => (
              <div
                key={item.date}
                className={
                  idx === 1
                    ? 'md:border-x md:border-[#1C2B1E]/12 md:px-10'
                    : ''
                }
              >
                <span
                  className="text-sm italic text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.date}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold text-[#162218]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#243527]/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. NUESTROS PILARES (SECCIÓN OSCURA EN VERDE BOSQUE #1C2B1E)
      ===================================================================== */}
      <section className="bg-[#1C2B1E] py-24 md:py-32 px-6 md:px-12 text-[#F7F6F1]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6]">
                Nuestros Pilares
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F7F6F1] leading-[1.12]">
                Compromiso innegociable en cada{' '}
                <span
                  className="italic font-normal text-[#C8DFC6]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  gota y envase.
                </span>
              </h2>
            </div>

            <p className="text-sm text-[#F7F6F1]/70 max-w-xs leading-relaxed">
              Tres principios rigen cada decisión dentro de nuestro laboratorio
              botánico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col justify-between border-t border-white/15 pt-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                  Pilar I
                </span>
                <h3 className="mt-3 text-2xl font-medium text-white">
                  Ciencia Consciente
                </h3>
                <p className="mt-4 text-sm text-[#F7F6F1]/75 leading-relaxed">
                  Aprovechamos nuestra formación química para crear fórmulas
                  estables, seguras y efectivas, eliminando rellenos
                  innecesarios y concentrando solo lo que tu piel aprovecha.
                </p>
              </div>
              <p
                className="mt-8 text-xs italic text-[#C8DFC6]/85"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Precisión molecular & pureza botánica
              </p>
            </div>

            <div className="flex flex-col justify-between border-t border-white/15 pt-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                  Pilar II
                </span>
                <h3 className="mt-3 text-2xl font-medium text-white">
                  100% Vegano & Ético
                </h3>
                <p className="mt-4 text-sm text-[#F7F6F1]/75 leading-relaxed">
                  Respetamos la vida en todas sus formas. Nuestros ingredientes
                  son estrictamente de origen vegetal y libres de crueldad
                  animal en cada etapa de desarrollo.
                </p>
              </div>
              <p
                className="mt-8 text-xs italic text-[#C8DFC6]/85"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Respeto absoluto por el entorno vivo
              </p>
            </div>

            <div className="flex flex-col justify-between border-t border-white/15 pt-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                  Pilar III
                </span>
                <h3 className="mt-3 text-2xl font-medium text-white">
                  Visión Sostenible
                </h3>
                <p className="mt-4 text-sm text-[#F7F6F1]/75 leading-relaxed">
                  Desde la selección de aceites prensados en frío hasta el
                  empaque reciclable, buscamos minimizar nuestra huella
                  ecológica cuidando el planeta que nos da todo.
                </p>
              </div>
              <p
                className="mt-8 text-xs italic text-[#C8DFC6]/85"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Envases conscientes de bajo impacto
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. MANIFIESTO & ESTÁNDAR DE PUREZA
      ===================================================================== */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl bg-[#EFECE3] p-8 sm:p-14 md:p-20 border border-[#1C2B1E]/10 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              Manifiesto Claurea
            </span>

            <blockquote
              className="mt-6 text-2xl sm:text-3xl md:text-4xl italic font-normal text-[#162218] leading-[1.3]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              “Claurea no es solo para mujeres o solo para hombres; es para
              todos los que buscan cuidado real.”
            </blockquote>

            <div className="mt-8 mx-auto max-w-2xl space-y-5 text-base text-[#243527]/85 leading-relaxed">
              <p>
                Cada fórmula lleva detrás una intención consciente: usar lo
                mejor de la naturaleza, con empaques que cuidan el medio
                ambiente y un enfoque que dice{' '}
                <strong className="font-semibold text-[#162218]">
                  “sé tú, pero con un toque especial”
                </strong>
                .
              </p>
              <p>
                Desde aquel primer bálsamo hasta los sérums de hoy, Claurea es
                un compromiso con la autenticidad — porque tu piel merece
                sentirse viva, cómoda y, sobre todo, tuya.
              </p>
            </div>

            {/* Estándares de Pureza Limpios */}
            <div className="mt-12 pt-10 border-t border-[#1C2B1E]/12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
              <div>
                <p className="text-xs font-semibold text-[#1C2B1E]">
                  · Sin parabenos
                </p>
                <p className="mt-1 text-[11px] text-[#243527]/65">
                  Conservación natural limpia
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1C2B1E]">
                  · Sin fragancias sintéticas
                </p>
                <p className="mt-1 text-[11px] text-[#243527]/65">
                  Aroma botánico auténtico
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1C2B1E]">
                  · Libre de petrolatos
                </p>
                <p className="mt-1 text-[11px] text-[#243527]/65">
                  Ceras y aceites vegetales
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1C2B1E]">
                  · Empaque Eco-friendly
                </p>
                <p className="mt-1 text-[11px] text-[#243527]/65">
                  Materiales reciclables
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. LLAMADO A LA ACCIÓN EDITORIAL
      ===================================================================== */}
      <section className="py-24 px-6 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
            Siguiente Paso
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#162218]">
            Únete a la revolución{' '}
            <span
              className="italic font-normal text-[#37533B]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              natural.
            </span>
          </h2>

          <p className="mt-4 mx-auto max-w-md text-base text-[#243527]/80 leading-relaxed">
            Descubre nuestra línea de productos esenciales diseñados para
            resaltar tu belleza real sin artificios.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/page/productos"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1C2B1E] px-8 py-4 text-sm font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-all duration-300"
            >
              <span>Explorar Productos</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="/page/ingredientes"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1C2B1E]/20 px-7 py-4 text-sm font-medium text-[#1C2B1E] hover:bg-white/70 transition-colors"
            >
              <span>Conoce Nuestros Ingredientes</span>
              <ArrowUpRight className="h-4 w-4 text-[#37533B]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
