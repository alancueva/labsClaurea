'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface LegalClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

const LEGAL_CLAUSES: LegalClause[] = [
  {
    id: 'identidad',
    number: '01',
    title: 'Identidad y aceptación',
    summary: 'Alcance general del uso del sitio web y compras en Claurea.',
    paragraphs: [
      'Al navegar en este sitio web o realizar un pedido de productos Claurea, aceptas estos Términos y Condiciones. Si no estás de acuerdo con alguno de los puntos descritos, te recomendamos no completar la compra ni utilizar los formularios del sitio.',
      'Claurea elabora productos cosméticos de origen natural y vegano en lotes pequeños dentro del territorio peruano. Podemos actualizar este documento cuando incorporemos nuevas fórmulas, medios de pago o condiciones logísticas; la fecha de última revisión siempre aparecerá en la cabecera.',
    ],
  },
  {
    id: 'productos',
    number: '02',
    title: 'Naturaleza de las fórmulas y uso cosmético',
    summary: 'Información sobre ingredientes, lotes frescos y alcance no médico.',
    paragraphs: [
      'Nuestras fórmulas están diseñadas exclusivamente para el cuidado cosmético externo de labios, pestañas, cejas, cabello y cuero cabelludo. No son medicamentos ni están destinadas a diagnosticar, tratar, curar o prevenir afecciones dermatológicas u oftalmológicas.',
      'Debido a que trabajamos con aceites prensados en frío, manteca de cacao virgen y macerados botánicos sin colorantes ni perfumes sintéticos, pueden presentarse ligeras variaciones de tono, aroma o consistencia entre un lote y otro sin afectar la calidad del producto.',
    ],
    bullets: [
      'Realiza una prueba de sensibilidad en el antebrazo antes del primer uso si tienes piel reactiva.',
      'Evita aplicar el sérum capilar sobre cuero cabelludo irritado, con heridas abiertas o infección activa.',
      'Conserva cada envase bien cerrado, en lugar fresco y protegido de la luz solar directa.',
    ],
  },
  {
    id: 'precios',
    number: '03',
    title: 'Precios, moneda y disponibilidad',
    summary: 'Expresión en soles peruanos (PEN) y gestión de stock.',
    paragraphs: [
      'Todos los precios publicados en el catálogo se expresan en soles peruanos (PEN / S/.) e incluyen los impuestos aplicables. El costo de envío se informa antes de confirmar el pedido según el destino seleccionado.',
      'Al producir en partidas pequeñas para preservar la frescura de los activos, la disponibilidad está sujeta a stock real. Si por error técnico un artículo quedara agotado luego de tu pago, nos comunicaremos contigo de inmediato para coordinar el cambio de fecha de despacho o el reembolso íntegro.',
    ],
  },
  {
    id: 'pedidos-envios',
    number: '04',
    title: 'Pedidos, despachos y entregas',
    summary: 'Preparación de lotes frescos y plazos referenciales en Perú.',
    paragraphs: [
      'Los pedidos confirmados se preparan y despachan dentro de las 24 a 48 horas hábiles posteriores a la validación del pago. Los plazos referenciales de entrega son de 1 a 2 días hábiles en Lima y de 2 a 4 días hábiles en provincias, sujetos a la cobertura del operador logístico.',
      'Es responsabilidad del cliente verificar que la dirección, referencia y número telefónico registrados sean correctos. Si la entrega no puede concretarse por datos incompletos o ausencia reiterada en el domicilio, el reenvío asumirá el costo adicional de transporte.',
    ],
  },
  {
    id: 'cambios-devoluciones',
    number: '05',
    title: 'Cambios, devoluciones y garantía',
    summary: 'Criterios de higiene cosmética y atención ante incidencias.',
    paragraphs: [
      'Por razones de higiene y seguridad sanitaria propias de los productos cosméticos de aplicación directa, no aceptamos cambios ni devoluciones de envases abiertos, probados o con el sello de protección manipulado.',
      'Si recibes un frasco dañado durante el transporte, incompleto o distinto al solicitado, escríbenos dentro de las 48 horas siguientes a la recepción adjuntando fotografías del empaque exterior y del producto para gestionar la reposición o devolución sin costo.',
    ],
  },
  {
    id: 'propiedad-intelectual',
    number: '06',
    title: 'Propiedad intelectual',
    summary: 'Protección de textos, fotografías, marca y fichas botánicas.',
    paragraphs: [
      'El nombre comercial Claurea, su logotipo, fotografías, descripciones de fórmulas, fichas del herbario botánico y diseño visual pertenecen a Claurea y están protegidos por la normativa aplicable de propiedad intelectual.',
      'No está permitida la reproducción total o parcial, redistribución ni uso comercial de estos contenidos sin autorización previa y por escrito.',
    ],
  },
  {
    id: 'privacidad',
    number: '07',
    title: 'Datos personales y ley aplicable',
    summary: 'Uso responsable de datos de compra y jurisdicción peruana.',
    paragraphs: [
      'Los datos proporcionados al realizar una consulta o pedido (nombre, correo, teléfono y dirección de entrega) se utilizan únicamente para coordinar la atención, facturación y envío de tus productos, conforme a la Ley N.º 29733 (Ley de Protección de Datos Personales del Perú).',
      'Estos Términos y Condiciones se rigen por las leyes de la República del Perú, incluyendo las disposiciones vigentes de protección al consumidor.',
    ],
  },
];

/**
 * Página editorial de Términos y Condiciones de Claurea.
 */
export default function TerminosCondiciones() {
  const [activeClauseId, setActiveClauseId] = useState<string>(
    LEGAL_CLAUSES[0].id
  );

  const handleSelectClause = (id: string) => {
    setActiveClauseId(id);
    const target = document.getElementById(`clausula-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. CABECERA EDITORIAL LEGAL
      ===================================================================== */}
      <header className="pt-28 pb-14 md:pt-36 md:pb-20 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                  Marco Legal · Transparencia Claurea
                </span>

              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Términos y{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  condiciones.
                </span>
              </h1>
            </div>

            <div className="max-w-md space-y-2">
              <p className="text-base text-[#243527]/80 leading-relaxed">
                Condiciones claras sobre el uso de este sitio, la naturaleza de
                nuestros lotes botánicos, envíos y garantías de compra.
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#37533B] font-semibold">
                Última actualización · Diciembre 2026
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. ÍNDICE LATERAL + CLÁUSULAS NUMERADAS
      ===================================================================== */}
      <main className="mx-auto max-w-6xl px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Índice de navegación rápida */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B] mb-4">
              Índice del documento
            </p>
            <nav
              aria-label="Índice de términos y condiciones"
              className="divide-y divide-[#1C2B1E]/10 border-y border-[#1C2B1E]/12"
            >
              {LEGAL_CLAUSES.map((clause) => {
                const isActive = activeClauseId === clause.id;
                return (
                  <button
                    key={clause.id}
                    type="button"
                    onClick={() => handleSelectClause(clause.id)}
                    className="w-full py-3.5 flex items-baseline gap-3 text-left transition-colors cursor-pointer group"
                  >
                    <span
                      className={`text-xs italic shrink-0 ${
                        isActive
                          ? 'text-[#37533B] font-semibold'
                          : 'text-[#243527]/45'
                      }`}
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {clause.number}.
                    </span>
                    <span
                      className={`text-sm transition-colors ${
                        isActive
                          ? 'font-semibold text-[#162218]'
                          : 'text-[#243527]/75 group-hover:text-[#162218]'
                      }`}
                    >
                      {clause.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Cuerpo de cláusulas */}
          <div className="lg:col-span-8 divide-y divide-[#1C2B1E]/15 border-b border-[#1C2B1E]/15">
            {LEGAL_CLAUSES.map((clause, index) => (
              <section
                key={clause.id}
                id={`clausula-${clause.id}`}
                className={`scroll-mt-28 ${
                  index === 0 ? 'pb-12' : 'py-12'
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className="text-base italic text-[#37533B] shrink-0"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {clause.number}.
                  </span>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#162218]">
                      {clause.title}
                    </h2>
                    <p
                      className="mt-1 text-sm italic text-[#37533B]"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {clause.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pl-8 sm:pl-9 space-y-4 text-sm sm:text-base text-[#243527]/85 leading-relaxed">
                  {clause.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}

                  {clause.bullets && (
                    <ul className="mt-5 rounded-2xl bg-[#EFECE3] p-6 border border-[#1C2B1E]/10 space-y-2.5 text-sm text-[#1C2B1E]">
                      {clause.bullets.map((item, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#37533B] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      {/* =====================================================================
          3. CIERRE EDITORIAL CON ACCESOS RELACIONADOS
      ===================================================================== */}
      <section className="bg-[#1C2B1E] text-[#F7F6F1] py-20 px-6 md:px-12">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6]">
              Consultas y soporte de pedido
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              ¿Necesitas aclarar algún punto antes de{' '}
              <span
                className="italic font-normal text-[#C8DFC6]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                realizar tu compra?
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#F7F6F1]/75 leading-relaxed">
              Revisa nuestras preguntas frecuentes o explora el catálogo
              completo de fórmulas botánicas de Claurea.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/page/productos"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F6F1] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1C2B1E] hover:bg-[#C8DFC6] transition-colors"
            >
              <span>Ver productos</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="/page/preguntas-frecuentes"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              <span>Preguntas frecuentes</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}