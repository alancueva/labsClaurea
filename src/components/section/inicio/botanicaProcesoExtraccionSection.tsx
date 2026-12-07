'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface BotanicalActive {
  id: string;
  number: string;
  name: string;
  latinName: string;
  target: string;
  benefit: string;
  extractionMethod: string;
  imageUrl: string;
}

const BOTANICAL_ACTIVES: BotanicalActive[] = [
  {
    id: 'ricino-jojoba',
    number: 'I',
    name: 'Aceite de Ricino & Jojoba Orgánica',
    latinName: 'Ricinus communis · Simmondsia chinensis',
    target: 'Para Pestañas y Cejas',
    benefit:
      'Ricos en ácido ricinoleico y ceramidas vegetales que penetran el folículo piloso sin obstruirlo, fortaleciendo la fibra desde la raíz y previniendo el quiebre.',
    extractionMethod: 'Prensado en frío a baja temperatura (< 35 °C)',
    imageUrl:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'romero-argan',
    number: 'II',
    name: 'Extracto de Romero & Argán Puro',
    latinName: 'Salvia rosmarinus · Argania spinosa',
    target: 'Para Reparación Capilar',
    benefit:
      'Estimula la microcirculación del cuero cabelludo mientras sella la cutícula capilar con vitamina E natural y ácidos grasos esenciales.',
    extractionMethod: 'Maceración botánica lenta de 4 semanas',
    imageUrl:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'ceras-karite',
    number: 'III',
    name: 'Cera de Abeja & Manteca de Karité',
    latinName: 'Cera alba · Vitellaria paradoxa',
    target: 'Para Cuidado Labial',
    benefit:
      'Crea una película respirable que retiene la hidratación celular durante horas frente al viento y la sequedad, sin derivados del petróleo.',
    extractionMethod: 'Filtrado artesanal sin blanqueadores químicos',
    imageUrl:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85',
  },
];

export default function FormulasSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentActive = BOTANICAL_ACTIVES[activeIndex];

  return (
    <section
      id="formulas"
      className="relative bg-[#1C2B1E] py-24 md:py-32 px-6 md:px-12 text-[#F7F6F1] selection:bg-[#C8DFC6] selection:text-[#1C2B1E]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado Editorial Numerado (Continuidad con 01 y 02) */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6]">
              Fórmulas & Alquimia Limpia
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F7F6F1] leading-[1.12]">
              La química detrás de cada gota{' '}
              <span
                className="italic font-normal text-[#C8DFC6]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                botánica.
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#F7F6F1]/70 max-w-xs leading-relaxed">
            Seleccionamos activos puros con trazabilidad completa, respetando el
            tiempo natural de cada extracción.
          </p>
        </div>

        {/* Bloque Interactivo: Selector de Activos (Izquierda) + Ficha Visual (Derecha) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna Izquierda: Lista Editorial Interactiva */}
          <div className="lg:col-span-6 space-y-2">
            {BOTANICAL_ACTIVES.map((item, idx) => {
              const isSelected = idx === activeIndex;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`group rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-white/[0.06] border-[#C8DFC6]/40'
                      : 'bg-transparent border-transparent hover:bg-white/[0.03] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-sm italic transition-colors ${
                          isSelected ? 'text-[#C8DFC6]' : 'text-[#F7F6F1]/40'
                        }`}
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {item.number}.
                      </span>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8DFC6]/80 block mb-1">
                          {item.target}
                        </span>
                        <h3
                          className={`text-xl sm:text-2xl font-medium tracking-tight transition-colors ${
                            isSelected
                              ? 'text-white'
                              : 'text-[#F7F6F1]/75 group-hover:text-white'
                          }`}
                        >
                          {item.name}
                        </h3>
                        <p
                          className="text-xs italic text-[#F7F6F1]/50 mt-0.5"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {item.latinName}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                        isSelected
                          ? 'text-[#C8DFC6] translate-x-0.5 -translate-y-0.5'
                          : 'text-white/25 group-hover:text-white/60'
                      }`}
                    />
                  </div>

                  {/* Descripción expandida solo en el activo seleccionado */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isSelected
                        ? 'grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-white/10'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-[#F7F6F1]/80 pl-8">
                        {item.benefit}
                      </p>
                      <p className="mt-3 pl-8 text-xs text-[#C8DFC6]">
                        Método:{' '}
                        <span className="text-[#F7F6F1]/70">
                          {item.extractionMethod}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Columna Derecha: Fotografía Editorial del Activo */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl bg-[#142016] border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.35)]">
              <div className="aspect-[4/4] w-full overflow-hidden">
                <img
                  key={currentActive.id}
                  src={currentActive.imageUrl}
                  alt={currentActive.name}
                  className="h-full w-full object-cover object-center transition-all duration-700 ease-out scale-100"
                />
              </div>

              {/* Pie técnico translúcido sobre la imagen */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#162318]/85 backdrop-blur-md p-5 border border-white/15">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                      Activo Seleccionado · {currentActive.target}
                    </p>
                    <p className="mt-1 text-base font-medium text-white">
                      {currentActive.name}
                    </p>
                  </div>
                  <a
                    href="#productos"
                    className="shrink-0 rounded-full bg-[#F7F6F1] px-4 py-2 text-xs font-medium text-[#1C2B1E] hover:bg-[#C8DFC6] transition-colors"
                  >
                    Ver fórmula
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de 3 Pasos del Proceso (Cierre Editorial Limpio) */}
        <div className="mt-20 pt-14 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8DFC6]">
              Paso 01 · Selección
            </span>
            <h4 className="mt-2 text-lg font-medium text-white">
              Cosecha de Origen Único
            </h4>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Trabajamos con aceites vegetales vírgenes sin refinar para
              conservar intactos sus antioxidantes y vitaminas liposolubles.
            </p>
          </div>

          <div className="md:border-x md:border-white/10 md:px-10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8DFC6]">
              Paso 02 · Formulación
            </span>
            <h4 className="mt-2 text-lg font-medium text-white">
              Sin Agua ni Rellenos
            </h4>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Fórmulas anhidras y concentradas donde cada mililitro aporta
              nutrición real, eliminando la necesidad de conservantes agresivos.
            </p>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8DFC6]">
              Paso 03 · Envasado
            </span>
            <h4 className="mt-2 text-lg font-medium text-white">
              Lotes Frescos Pequeños
            </h4>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Preparamos cada lote en pequeñas cantidades para garantizar la
              máxima potencia botánica desde nuestro laboratorio hasta tu piel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
