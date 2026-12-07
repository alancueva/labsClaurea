"use client";
import React, { useState, useEffect } from "react";
import { Search, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

interface ProductHighlight {
  id: string;
  name: string;
  benefit: string;
  category: string;
}

const FEATURED_SEARCHES: ProductHighlight[] = [
  {
    id: "1",
    name: "Elixir Botánico Celular",
    benefit: "Regeneración y luminosidad profunda",
    category: "Sueros",
  },
  {
    id: "2",
    name: "Extracto Puro de Muña & Lavanda",
    benefit: "Calma y equilibrio neuro-sensorial",
    category: "Aceites Esenciales",
  },
  {
    id: "3",
    name: "Crema Adaptógena de Altura",
    benefit: "Barrera protectora antioxidante",
    category: "Hidratación",
  },
];

export default function HeroSection() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);

  // Detectar scroll para dar soporte sutil a la barra fija superior
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = FEATURED_SEARCHES.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.benefit.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleQuickExplore = (e: React.FormEvent) => {
    e.preventDefault();
    const section = document.getElementById("productos");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#4A6B4E] selection:text-white">
      {/* =====================================================================
          2. HERO SECTION SINTETIZADO
          Fondo fotográfico de colinas verdes con niebla luminosa superior que
          coexiste naturalmente con la barra superior.
      ===================================================================== */}
      <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-28 pb-12 md:pt-36 md:pb-14">
        {/* Imagen de Fondo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85"
            alt="Montañas verdes envueltas en niebla natural al amanecer"
            className="h-full w-full object-cover object-center"
          />

          {/* Degradado atmosférico continuo desde el borde superior */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(246, 245, 239, 0.94) 0%, rgba(246, 245, 239, 0.78) 34%, rgba(235, 238, 229, 0.20) 62%, rgba(19, 32, 21, 0.80) 100%)",
            }}
          />
        </div>

        {/* Contenido Central del Hero */}
        <div className="relative z-20 mx-auto max-w-4xl px-6 text-center my-auto">
          {/* Etiqueta superior limpia y editorial (sin íconos artificiales) */}
          {/* <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#1C2B1E]/15 bg-white/65 backdrop-blur-sm px-4 py-1.5 text-xs font-medium tracking-wide text-[#243527]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#37533B]" />
            <span>Formulación Botánica de Alta Pureza · 100% Origen Natural</span>
          </div> */}

          {/* Titular Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-semibold tracking-tight text-[#162218] leading-[1.08]">
            Donde la ciencia se encuentra con la{" "}
            <span
              className="italic font-normal text-[#37533B]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              sabiduría ancestral.
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[#243527]/85 font-normal leading-relaxed">
            Descubre el poder de los ingredientes naturales en cada gota.
            Extractos puros cosechados de forma sostenible y potenciados por
            biotecnología limpia para tu bienestar diario.
          </p>

          {/* Barra de Exploración Integrada */}
          <div className="relative mx-auto mt-9 max-w-xl">
            <form
              onSubmit={handleQuickExplore}
              className="flex items-center rounded-full bg-white/95 backdrop-blur-xl p-1.5 pl-5 shadow-[0_14px_40px_rgb(22,34,24,0.12)] border border-white transition-all focus-within:ring-2 focus-within:ring-[#4A6B4E]/35"
            >
              <Search className="h-4 w-4 text-[#5A6E5D] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busca por necesidad: hidratación, calma, sueros..."
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[#1C2B1E] placeholder-[#5A6E5D]/75 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#1C2B1E] px-6 py-3 text-sm font-medium text-white hover:bg-[#324B35] transition-all duration-300 cursor-pointer"
              >
                <span>Explorar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Sugerencias rápidas al enfocar (superpuestas por encima del resto del hero) */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white/98 backdrop-blur-xl p-3 text-left shadow-[0_20px_50px_rgba(22,34,24,0.22)] border border-[#1C2B1E]/15 z-50">
                <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5A6E5D]">
                  Fórmulas Destacadas
                </p>
                <div className="mt-1 space-y-1">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((prod) => (
                      <a
                        key={prod.id}
                        href="#productos"
                        className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#F2F4EE] transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1C2B1E]">
                            {prod.name}
                          </p>
                          <p className="text-xs text-[#5A6E5D]">
                            {prod.benefit}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#37533B]">
                          {prod.category}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-xs text-[#5A6E5D]">
                      No hay coincidencias exactas, explora nuestro catálogo
                      completo.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Enlaces secundarios discretos */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#F7F6F1]/90">
            <Link
              href={"/page/productos"}
              className="underline decoration-[#F7F6F1]/90 underline-offset-4 hover:text-[#1C2B1E] transition-colors"
            >

            Ver todos los productos
            </Link>
            <span className="text-[#1C2B1E]/30">•</span>
            <a
              href="#acerca"
              className="underline decoration-[#F7F6F1]/90 underline-offset-4 hover:text-[#1C2B1E] transition-colors"
            >
              Conoce nuestra sabiduria ancestral
            </a>
          </div>
        </div>

        {/* ===================================================================
            3. BARRA INFERIOR DE PILARES (TIPOGRAFÍA LIMPIA SIN ÍCONOS RECARGADOS)
        =================================================================== */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 rounded-2xl border border-white/15 bg-[#162318]/45 backdrop-blur-md px-8 py-5 text-white/95 shadow-lg">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#C8DFC6] mb-1">
                01 · Pureza
              </p>
              <p className="text-sm font-semibold tracking-tight">
                100% Botánico & Puro
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                Sin parabenos, siliconas ni fragancias sintéticas
              </p>
            </div>

            <div className="sm:border-x sm:border-white/15 sm:px-8">
              <p className="text-[11px] uppercase tracking-widest text-[#C8DFC6] mb-1">
                02 · Ciencia
              </p>
              <p className="text-sm font-semibold tracking-tight">
                Eficacia Clínicamente Probada
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                Activos estandarizados de máxima biodisponibilidad
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#C8DFC6] mb-1">
                03 · Origen
              </p>
              <p className="text-sm font-semibold tracking-tight">
                Cosecha Ética Sostenible
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                Trazabilidad directa desde comunidades recolectoras
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
