'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  Search,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';

type FAQCategory = 'todas' | 'general' | 'formulas' | 'uso' | 'envios';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FAQCategory, 'todas'>;
  categoryLabel: string;
}

const FAQ_DATA: FAQItem[] = [
  // --- GENERAL & MARCA ---
  {
    id: 'que-es-claurea',
    category: 'general',
    categoryLabel: 'General & Marca',
    question: '¿Qué es Claurea y cuál es su filosofía de formulación?',
    answer:
      'Claurea es una marca de cosmética natural y vegana nacida en 2023 a partir de fundamentos en Química. Nos enfocamos en crear fórmulas puras, anhidras y transparentes —sin petrolatos, siliconas ni rellenos ocultos— que respetan la biología de tu piel y el entorno.',
  },
  {
    id: 'empaques-sostenibles',
    category: 'general',
    categoryLabel: 'General & Marca',
    question: '¿Sus empaques son sostenibles y reciclables?',
    answer:
      'Sí. Utilizamos envases PET 100% reciclables libres de BPA para nuestros bálsamos labiales y sérums de pestañas, y frascos de vidrio ámbar con protección UV para el sérum capilar, preservando la estabilidad de los aceites y minimizando el impacto ambiental.',
  },
  {
    id: 'vegano-cruelty-free',
    category: 'general',
    categoryLabel: 'General & Marca',
    question: '¿Todos los productos de Claurea son 100% veganos y libres de crueldad?',
    answer:
      'Absolutamente. Ninguna de nuestras fórmulas contiene ingredientes de origen animal ni derivados como cera de abeja o carmín; empleamos manteca de cacao virgen, ceras y micas de origen vegetal/mineral ético, y jamás realizamos pruebas en animales.',
  },

  // --- FÓRMULAS & SEGURIDAD ---
  {
    id: 'todo-tipo-piel',
    category: 'formulas',
    categoryLabel: 'Fórmulas & Seguridad',
    question: '¿Los productos son aptos para todo tipo de piel?',
    answer:
      'Sí. Nuestras fórmulas están elaboradas con lípidos biomiméticos como aceite de jojoba dorado, aceite de ricino prensado en frío, manteca de cacao y vitamina E natural. Si tienes piel extremadamente reactiva o condiciones dermatológicas previas, sugerimos realizar una prueba de sensibilidad en el antebrazo o consultar con tu dermatólogo.',
  },
  {
    id: 'beneficios-serum-pestanas',
    category: 'formulas',
    categoryLabel: 'Fórmulas & Seguridad',
    question: '¿Qué beneficios tiene el Sérum Fortalecedor de Pestañas y Cejas?',
    answer:
      'Nutre profundamente, hidrata y revitaliza el folículo gracias a su sinergia de aceite de ricino (rico en ácido ricinoleico), aceite de jojoba y oleato artesanal de romero. Ayuda a reparar el debilitamiento causado por el uso frecuente de máscara de pestañas y favorece una mayor densidad natural sin prostaglandinas sintéticas.',
  },
  {
    id: 'libre-prostaglandinas',
    category: 'formulas',
    categoryLabel: 'Fórmulas & Seguridad',
    question: '¿El sérum de pestañas oscurece el párpado o irrita los ojos?',
    answer:
      'No. A diferencia de los tratamientos convencionales con análogos de prostaglandinas, nuestra fórmula es 100% botánica y libre de hormonas sintéticas, por lo que no pigmenta la piel del párpado ni provoca irritación ocular cuando se aplica correctamente en la línea externa.',
  },
  {
    id: 'embarazo-lactancia',
    category: 'formulas',
    categoryLabel: 'Fórmulas & Seguridad',
    question: '¿Puedo usar los productos durante el embarazo o la lactancia?',
    answer:
      'El Bálsamo Labial Reparador es completamente seguro durante todas las etapas. En el caso de los sérums que contienen esencia u oleato de romero, recomendamos consultar previamente con tu médico tratante antes de incorporarlos a tu rutina.',
  },

  {
    id: 'bioserum-cuero-cabelludo-hongo',
    category: 'formulas',
    categoryLabel: 'Fórmulas & Seguridad',
    question:
      '¿El Sérum Reparador Capilar (Biosérum) se puede aplicar en un cuero cabelludo con hongos, irritación o comezón?',
    answer:
      'No recomendamos aplicarlo sobre un cuero cabelludo con infección por hongos activa, heridas abiertas, irritación intensa o comezón persistente. Aunque contiene romero y aceites botánicos, los aceites vegetales pueden servir de sustrato para microorganismos como Malassezia o agravar un cuadro inflamatorio. Trata primero la afección con un dermatólogo y, una vez recuperada la piel, incorpóralo de forma gradual.',
  },
  {
    id: 'hidratalash-contacto-ocular',
    category: 'uso',
    categoryLabel: 'Ritual de Uso',
    question:
      '¿Qué pasa si el Sérum de Pestañas y Cejas (Hidratalash) me cae dentro del ojo al aplicarlo?',
    answer:
      'Al ser una fórmula oleosa sin prostaglandinas sintéticas, suele generar visión borrosa temporal o una leve molestia por la película de aceite, pero no contiene hormonas irritantes. Si ocurre, no frotes el ojo: enjuaga suavemente con abundante agua limpia o suero fisiológico estéril y retira el exceso por fuera con un paño limpio. Si el ardor o enrojecimiento persiste, suspende su uso y consulta con un oftalmólogo.',
  },

  // --- RITUAL DE USO ---
  {
    id: 'uso-serum-capilar',
    category: 'uso',
    categoryLabel: 'Ritual de Uso',
    question: '¿Cómo debo usar el Sérum Reparador Capilar?',
    answer:
      'Como tratamiento en raíz: aplica de 3 a 5 gotas con el gotero directamente sobre el cuero cabelludo y masajea suavemente con las yemas de los dedos durante 3 minutos para estimular la microcirculación. Úsalo de 3 a 4 veces por semana (idealmente 30 minutos antes del lavado o por la noche). Para controlar el frizz en puntas, aplica 1 a 2 gotas sobre el cabello húmedo o seco.',
  },
  {
    id: 'tiempo-resultados',
    category: 'uso',
    categoryLabel: 'Ritual de Uso',
    question: '¿En cuánto tiempo notaré resultados visibles?',
    answer:
      'Con el Bálsamo Labial la hidratación y suavidad son inmediatas desde la primera aplicación. En el Sérum de Pestañas y Cejas y el Sérum Capilar, notarás mayor flexibilidad y reducción del quiebre desde las primeras 2 semanas, y un fortalecimiento visible a partir de la cuarta semana de uso constante.',
  },
  {
    id: 'extensiones-pestanas',
    category: 'uso',
    categoryLabel: 'Ritual de Uso',
    question: '¿Puedo usar el sérum si llevo extensiones de pestañas o laminado de cejas?',
    answer:
      'En cejas laminadas es ideal para nutrir y prolongar la salud del vello. Si usas extensiones de pestañas, recomendamos aplicarlo únicamente en las cejas, ya que los aceites naturales pueden debilitar el adhesivo sintético de las extensiones.',
  },

  // --- CONSERVACIÓN & ENVÍOS ---
  {
    id: 'tiempo-vida',
    category: 'envios',
    categoryLabel: 'Conservación & Envíos',
    question: '¿Cuál es el tiempo de vida y cómo debo conservar los productos?',
    answer:
      'Al formular sin conservantes sintéticos agresivos y trabajar en lotes frescos pequeños, recomendamos utilizar el bálsamo labial y los sérums dentro de los 6 a 12 meses posteriores a su apertura. Consérvalos bien cerrados en un lugar fresco, seco y alejados de la luz solar directa.',
  },
  {
    id: 'envios-peru',
    category: 'envios',
    categoryLabel: 'Conservación & Envíos',
    question: '¿Realizan envíos a todo el Perú y cuánto demoran?',
    answer:
      'Sí, realizamos envíos seguros a todo el Perú. Los pedidos se despachan en lotes frescos dentro de las 24 a 48 horas hábiles posteriores a tu compra, con tiempos de entrega estimados de 1 a 2 días hábiles en Lima y de 2 a 4 días hábiles en provincias.',
  },
];

export default function PreguntasFrecuentes() {
  const [selectedCategory, setSelectedCategory] =
    useState<FAQCategory>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const categories: Array<{ id: FAQCategory; label: string }> = [
    { id: 'todas', label: 'Todas (12)' },
    { id: 'general', label: 'General & Marca' },
    { id: 'formulas', label: 'Fórmulas & Seguridad' },
    { id: 'uso', label: 'Ritual de Uso' },
    { id: 'envios', label: 'Conservación & Envíos' },
  ];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCat =
      selectedCategory === 'todas' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. CABECERA EDITORIAL & BUSCADOR DE DUDAS
      ===================================================================== */}
      <header className="pt-28 pb-14 md:pt-36 md:pb-20 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                Centro de Consultas · Claridad Botánica
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Preguntas{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  frecuentes.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#243527]/80 max-w-md leading-relaxed">
              Todo lo que necesitas saber sobre nuestras fórmulas naturales,
              modos de aplicación y conservación de cada frasco.
            </p>
          </div>

          {/* Filtros por Tema + Buscador */}
          <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#243527]/60 mr-2">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Tema:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${isActive
                        ? 'bg-[#1C2B1E] text-[#F7F6F1]'
                        : 'bg-white/65 text-[#1C2B1E]/80 border border-[#1C2B1E]/12 hover:bg-white'
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-[#37533B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar una consulta..."
                className="w-full rounded-full bg-white/80 border border-[#1C2B1E]/15 pl-10 pr-4 py-2 text-xs text-[#1C2B1E] placeholder-[#243527]/55 focus:outline-none focus:ring-2 focus:ring-[#37533B]/30"
              />
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. LISTADO EDITORIAL DE ACORDEONES (SIN CAJAS PESADAS)
      ===================================================================== */}
      <main className="mx-auto max-w-5xl px-6 md:px-12 py-16 md:py-24">
        {filteredFaqs.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg text-[#243527]/75">
              No encontramos preguntas relacionadas con “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todas');
              }}
              className="mt-4 rounded-full bg-[#1C2B1E] px-6 py-2.5 text-xs font-medium text-white cursor-pointer"
            >
              Ver las 12 preguntas
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#1C2B1E]/15 border-y border-[#1C2B1E]/15">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const numberFormatted = String(idx + 1).padStart(2, '0');

              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleFAQ(item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-7 flex items-start sm:items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`text-sm italic shrink-0 transition-colors ${isOpen
                            ? 'text-[#37533B] font-semibold'
                            : 'text-[#243527]/45'
                          }`}
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {numberFormatted}.
                      </span>

                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B] block mb-1.5">
                          {item.categoryLabel}
                        </span>
                        <h2
                          className={`text-lg sm:text-xl font-medium tracking-tight transition-colors ${isOpen
                              ? 'text-[#162218]'
                              : 'text-[#1C2B1E]/90 group-hover:text-[#162218]'
                            }`}
                        >
                          {item.question}
                        </h2>
                      </div>
                    </div>

                    <span
                      className={`mt-1 sm:mt-0 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen
                          ? 'bg-[#1C2B1E] border-[#1C2B1E] text-[#F7F6F1]'
                          : 'border-[#1C2B1E]/15 text-[#1C2B1E] group-hover:border-[#1C2B1E]/40'
                        }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-8 pl-8 sm:pl-12 pr-4 sm:pr-14">
                      <p className="text-sm sm:text-base text-[#243527]/85 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* =====================================================================
          3. BLOQUE DE ASESORÍA PERSONALIZADA (CIERRE EDITORIAL)
      ===================================================================== */}
      <section className="bg-[#1C2B1E] text-[#F7F6F1] py-20 px-6 md:px-12">
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6]">
              Atención Directa de Laboratorio
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              ¿Tienes una duda específica sobre tu{' '}
              <span
                className="italic font-normal text-[#C8DFC6]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                rutina o piel?
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#F7F6F1]/75 leading-relaxed">
              Escríbenos directamente y te orientaremos sobre la fórmula más
              adecuada para tus necesidades.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/page/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F6F1] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1C2B1E] hover:bg-[#C8DFC6] transition-colors"
            >
              <span>Explorar productos</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="/page/ingredientes"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              <span>Ver ingredientes</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}