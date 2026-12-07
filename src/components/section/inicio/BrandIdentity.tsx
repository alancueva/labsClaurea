import React from "react";

export default function BrandIdentity() {
  // En tu proyecto Next.js local puedes volver a cambiar esta ruta a '/hojas-verde-1.jpg'
  const natureImageUrl =
    "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=85";

  return (
    <section
      id="acerca"
      className="relative bg-[#F5F4EF] py-24 md:py-32 px-6 md:px-12 text-[#1C2B1E] selection:bg-[#37533B] selection:text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado Editorial Superior */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-[#1C2B1E]/15 pb-6 gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              Acerca de Claurea
            </span>
            <p className="mt-1 text-sm text-[#243527]/70">
              Formulación consciente desde el origen
            </p>
          </div>
          <span className="text-xs font-medium tracking-widest text-[#1C2B1E]/50 uppercase">
            Est. Septiembre 2023 · #claurea
          </span>
        </div>

        {/* Contenido Principal: Historia e Imagen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Columna de Texto (7 columnas) */}
          <div className="lg:col-span-7 text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#162218] leading-[1.12]">
              Nuestra historia nace de la química pura y el respeto por lo{" "}
              <span
                className="italic font-normal text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                esencial.
              </span>
            </h2>

            <p className="mt-8 text-base sm:text-lg leading-relaxed text-[#243527]/85 max-w-xl font-normal">
              Claurea nació en septiembre de 2023 en una mesa pequeña, con un
              solo objetivo: hacer un bálsamo labial que de verdad cuidara, sin
              trucos ni ingredientes dudosos. Con lo que sabía de Química,
              mezclé aceites y ceras naturales hasta dar con algo puro que
              hidratara de fondo y protegiera de verdad.
            </p>

            {/* Cita / Sello Editorial Inferior */}
            <div className="mt-10 pt-8 border-t border-[#1C2B1E]/10 flex flex-wrap items-center gap-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#37533B] font-semibold">
                  Origen
                </p>
                <p className="mt-1 text-sm font-medium text-[#1C2B1E]">
                  Fórmulas de laboratorio artesanal
                </p>
              </div>
              <div className="h-8 w-px bg-[#1C2B1E]/15 hidden sm:block" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#37533B] font-semibold">
                  Compromiso
                </p>
                <p className="mt-1 text-sm font-medium text-[#1C2B1E]">
                  Ceras y aceites 100% puros
                </p>
              </div>
            </div>
          </div>

          {/* Columna de Imagen (5 columnas) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl bg-[#E7E5DC] shadow-[0_24px_60px_rgba(28,43,30,0.12)] group">
              <img
                src={natureImageUrl}
                alt="Ingredientes botánicos y hojas naturales de Claurea"
                loading="lazy"
                className="w-full h-[420px] sm:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Pie sutil integrado sobre la foto */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#F7F6F1]/90 backdrop-blur-md px-4 py-3 border border-white/60">
                <p className="text-xs font-medium text-[#1C2B1E]">
                  Extracción botánica limpia · Sin aditivos sintéticos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
