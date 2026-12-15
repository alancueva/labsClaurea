import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {

  return (
    <section className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] flex items-center justify-center px-6 md:px-12 py-20 selection:bg-[#37533B] selection:text-white">
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Columna Izquierda: Composición Tipográfica Editorial */}
        <div className="lg:col-span-7 text-left">
          {/* <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1C2B1E]/15 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#37533B]" />
            <span>Error 404 · Ruta Extraviada</span>
          </div> */}

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
            Esta fórmula no se encuentra en nuestro{' '}
            <span
              className="italic font-normal text-[#37533B]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              apotecario.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#243527]/80 leading-relaxed">
            Es posible que el enlace haya cambiado o que la página ya no esté
            disponible. Puedes regresar al inicio o explorar nuestras fórmulas
            botánicas esenciales.
          </p>

          {/* Botones de Acción */}
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C2B1E] px-8 py-4 text-sm font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Volver al inicio</span>
            </a>

            <a
              href="/page/productos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1C2B1E]/20 bg-white/65 px-8 py-4 text-sm font-medium text-[#1C2B1E] hover:bg-white transition-colors"
            >
              <span>Ver catálogo</span>
              <ArrowUpRight className="h-4 w-4 text-[#37533B]" />
            </a>
          </div>

          {/* Accesos Directos Discretos */}
          <div className="mt-12 pt-8 border-t border-[#1C2B1E]/12 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-[#243527]/70">
            <span className="uppercase tracking-[0.18em] text-[#37533B] font-semibold">
              Sugerencias:
            </span>
            <a
              href="/page/productos/balsamo-labial"
              className="hover:text-[#1C2B1E] underline decoration-[#1C2B1E]/25 underline-offset-4 transition-colors"
            >
              Bálsamo Labial
            </a>
            <a
              href="/page/productos/serum-pestanas-cejas"
              className="hover:text-[#1C2B1E] underline decoration-[#1C2B1E]/25 underline-offset-4 transition-colors"
            >
              Sérum Pestañas & Cejas
            </a>
            <a
              href="/page/acerca-de"
              className="hover:text-[#1C2B1E] underline decoration-[#1C2B1E]/25 underline-offset-4 transition-colors"
            >
              Nuestra Historia
            </a>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta Visual Botánica con 404 Superpuesto */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl bg-[#EAE8DF] aspect-[4/5] shadow-[0_24px_60px_rgba(28,43,30,0.12)]">
            <img
              src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85"
              alt="Hojas botánicas naturales de Claurea"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(22, 34, 24, 0.15) 0%, rgba(22, 34, 24, 0.72) 100%)',
              }}
            />

            {/* Número 404 Editorial sobre la imagen */}
            <div className="absolute inset-0 flex flex-col justify-between p-8 text-[#F7F6F1]">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#C8DFC6]">
                Claurea · Apotecario
              </span>

              <div>
                <p
                  className="text-7xl sm:text-8xl italic font-normal leading-none text-white/95"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  404
                </p>
                <p className="mt-3 text-xs text-[#F7F6F1]/80 leading-relaxed max-w-xs">
                  “Incluso en la naturaleza, perder el sendero es una invitación
                  a volver a lo esencial.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}