'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PrivacyClause {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

const PRIVACY_CLAUSES: PrivacyClause[] = [
  {
    id: 'alcance',
    number: '01',
    title: 'Compromiso y marco normativo',
    summary: 'Respeto por tu privacidad conforme a la legislación peruana.',
    paragraphs: [
      'En Claurea tratamos tu información personal con la misma transparencia con la que formulamos cada lote botánico. Esta Política de Privacidad explica qué datos recopilamos cuando navegas en nuestro sitio web, nos escribes o realizas un pedido, y cómo los protegemos.',
      'El tratamiento de datos personales se realiza conforme a la Ley N.º 29733 (Ley de Protección de Datos Personales de la República del Perú) y su reglamento vigente.',
    ],
  },
  {
    id: 'datos-recopilados',
    number: '02',
    title: 'Datos que recopilamos',
    summary: 'Solo la información necesaria para preparar y entregar tu pedido.',
    paragraphs: [
      'No solicitamos datos sensibles innecesarios. Únicamente recopilamos la información que tú nos proporcionas de manera voluntaria al completar una compra o realizar una consulta:',
    ],
    bullets: [
      'Datos de identificación y contacto: nombre completo, correo electrónico y número de teléfono o WhatsApp.',
      'Datos de entrega: departamento, provincia, distrito, dirección exacta y referencias para el operador logístico.',
      'Datos del pedido: productos seleccionados, cantidades, comprobante solicitado y estado del envío.',
      'Datos técnicos básicos de navegación necesarios para el funcionamiento del carrito y la seguridad del sitio.',
    ],
  },
  {
    id: 'finalidad',
    number: '03',
    title: 'Para qué usamos tu información',
    summary: 'Finalidades concretas, sin venta ni cesión comercial a terceros.',
    paragraphs: [
      'Utilizamos tus datos personales exclusivamente para gestionar tu experiencia de compra y atención directa:',
    ],
    bullets: [
      'Confirmar tu pedido, preparar el lote fresco y coordinar el despacho en Lima y provincias.',
      'Emitir el comprobante de pago correspondiente y atender cambios, incidencias de transporte o consultas.',
      'Responder dudas sobre el uso, conservación o ingredientes de nuestras fórmulas.',
      'Enviarte novedades o lanzamientos únicamente si te suscribiste o autorizaste recibirlos de forma expresa.',
    ],
  },
  {
    id: 'terceros',
    number: '04',
    title: 'Compartición con proveedores esenciales',
    summary: 'Acceso limitado solo a quienes hacen posible tu entrega y pago.',
    paragraphs: [
      'Claurea no vende, alquila ni intercambia tu información personal con terceros con fines publicitarios.',
      'Solo compartimos los datos estrictamente indispensables con empresas de mensajería u operadores logísticos (nombre, teléfono y dirección de entrega) y pasarelas de pago o entidades bancarias cuando corresponde validar una transacción, además de requerimientos legales emitidos por autoridad competente.',
    ],
  },
  {
    id: 'cookies',
    number: '05',
    title: 'Cookies y almacenamiento del navegador',
    summary: 'Uso funcional para recordar tu bolsa de compras y preferencias.',
    paragraphs: [
      'Nuestro sitio emplea almacenamiento local y cookies técnicas esenciales para conservar los productos que agregas al carrito, mantener fluida la navegación y proteger los formularios frente a usos indebidos.',
      'Puedes restringir o eliminar las cookies en cualquier momento desde la configuración de tu navegador; ten en cuenta que desactivar las esenciales podría impedir que el carrito guarde tu selección.',
    ],
  },
  {
    id: 'conservacion-seguridad',
    number: '06',
    title: 'Seguridad y plazo de conservación',
    summary: 'Resguardo razonable durante el tiempo necesario para cada fin.',
    paragraphs: [
      'Aplicamos medidas técnicas y organizativas razonables para evitar el acceso no autorizado, pérdida o alteración de tus datos personales.',
      'Conservamos la información únicamente durante el tiempo necesario para cumplir con la entrega del pedido, la atención postventa y las obligaciones tributarias o contables aplicables en el Perú.',
    ],
  },
  {
    id: 'derechos-arco',
    number: '07',
    title: 'Tus derechos ARCO y cambios a esta política',
    summary: 'Acceso, rectificación, cancelación y oposición en cualquier momento.',
    paragraphs: [
      'Como titular de tus datos personales, puedes ejercer en cualquier momento tus derechos de Acceso, Rectificación, Cancelación y Oposición (derechos ARCO), así como revocar tu consentimiento para comunicaciones opcionales, escribiéndonos a través de nuestros canales oficiales de contacto indicando tu nombre completo y solicitud.',
      'Podemos actualizar esta Política de Privacidad cuando incorporemos nuevas funcionalidades o cambie la normativa aplicable. La fecha de última revisión siempre figurará en la parte superior.',
    ],
  },
];

/**
 * Página editorial de Política de Privacidad de Claurea.
 */
export default function PoliticaPrivacidad() {
  const [activeClauseId, setActiveClauseId] = useState<string>(
    PRIVACY_CLAUSES[0].id
  );

  const handleSelectClause = (id: string) => {
    setActiveClauseId(id);
    const target = document.getElementById(`privacidad-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. CABECERA EDITORIAL DE PRIVACIDAD
      ===================================================================== */}
      <header className="pt-28 pb-14 md:pt-36 md:pb-20 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                  Protección de Datos · Ley N.º 29733
                </span>

              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Política de{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  privacidad.
                </span>
              </h1>
            </div>

            <div className="max-w-md space-y-2">
              <p className="text-base text-[#243527]/80 leading-relaxed">
                Cómo cuidamos, utilizamos y resguardamos los datos personales
                que compartes al explorar o comprar en Claurea.
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#37533B] font-semibold">
                Última actualización · Diciembre 2026
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. ÍNDICE LATERAL + CLÁUSULAS DE PRIVACIDAD
      ===================================================================== */}
      <main className="mx-auto max-w-6xl px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Índice de navegación rápida */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B] mb-4">
              Índice del documento
            </p>
            <nav
              aria-label="Índice de política de privacidad"
              className="divide-y divide-[#1C2B1E]/10 border-y border-[#1C2B1E]/12"
            >
              {PRIVACY_CLAUSES.map((clause) => {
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
            {PRIVACY_CLAUSES.map((clause, index) => (
              <section
                key={clause.id}
                id={`privacidad-${clause.id}`}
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
              Documentación legal relacionada
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              ¿Deseas revisar también nuestras condiciones de{' '}
              <span
                className="italic font-normal text-[#C8DFC6]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                compra y envío?
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#F7F6F1]/75 leading-relaxed">
              Consulta nuestros Términos y Condiciones o resuelve tus dudas en
              la sección de preguntas frecuentes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/page/terminos-y-condiciones"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F6F1] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1C2B1E] hover:bg-[#C8DFC6] transition-colors"
            >
              <span>Términos y condiciones</span>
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