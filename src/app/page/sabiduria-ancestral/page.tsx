'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface AncestralIngredient {
  id: string;
  index: string;
  name: string;
  latinName: string;
  whoUsedIt: string;
  whatFor: string;
  todayInClaurea: string;
  productLabel: string;
  productHref: string;
}

const ANCESTRAL_INGREDIENTS: AncestralIngredient[] = [
  {
    id: 'ricino',
    index: '01',
    name: 'Ricino',
    latinName: 'Ricinus communis',
    whoUsedIt: 'Antiguas culturas del Medio Oriente, África y la India.',
    whatFor:
      'El aceite se aplicaba sobre la piel y el cabello para nutrirlos y protegerlos.',
    todayInClaurea:
      'Su ácido ricinoleico ayuda a fortalecer pestañas y cejas desde la raíz, con prensado en frío.',
    productLabel: 'Sérum Pestañas y Cejas',
    productHref: '/page/productos/serum-pestanas-cejas',
  },
  {
    id: 'jojoba',
    index: '02',
    name: 'Jojoba',
    latinName: 'Simmondsia chinensis',
    whoUsedIt:
      'Pueblos originarios del desierto de Sonora, en el norte de México y el suroeste de Estados Unidos.',
    whatFor:
      'Usaban el aceite de su semilla para cuidar la piel y el cabello frente al sol y la sequedad.',
    todayInClaurea:
      'Su textura ligera se parece al sebo natural de la piel y se absorbe sin obstruir el folículo.',
    productLabel: 'Sérum Pestañas y Cejas',
    productHref: '/page/productos/serum-pestanas-cejas',
  },
  {
    id: 'romero',
    index: '03',
    name: 'Romero',
    latinName: 'Salvia rosmarinus',
    whoUsedIt:
      'Comunidades del Mediterráneo, desde la antigua Grecia y Roma.',
    whatFor:
      'Se preparaba en infusiones y aceites para el cuidado del cabello y del cuero cabelludo.',
    todayInClaurea:
      'Lo maceramos lentamente durante 4 semanas para llevar su aporte a la raíz y sellar la cutícula.',
    productLabel: 'Sérum Reparador Capilar',
    productHref: '/page/productos/serum-reparador-capilar',
  },
  {
    id: 'cacao',
    index: '04',
    name: 'Cacao',
    latinName: 'Theobroma cacao',
    whoUsedIt: 'Culturas de Mesoamérica y de la cuenca amazónica.',
    whatFor:
      'Era alimento, bebida ceremonial y también una grasa valiosa para proteger la piel.',
    todayInClaurea:
      'Su manteca forma una película respirable que protege los labios del viento y la sequedad.',
    productLabel: 'Bálsamo Labial Reparador',
    productHref: '/page/productos/balsamo-labial',
  },
];

/**
 * Sección editorial "Sabiduría ancestral" (#sabiduria).
 * Ubicación recomendada: entre "Acerca de Claurea" (#acerca) y "Colección Botánica" (#productos).
 */
export default function SabiduriaAncestralSection() {
  return (
    <section
      id="sabiduria"
      className="relative bg-[#EFECE3] py-24 md:py-32 px-6 md:px-12 text-[#1C2B1E] border-t border-[#1C2B1E]/10 selection:bg-[#37533B] selection:text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado Editorial */}
        <div className="mb-16 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between border-b border-[#1C2B1E]/15 pb-10 gap-8">
          <div className="max-w-2xl">
            <span className="inline-block border-b border-[#37533B]/55 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              Sabiduría ancestral
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#162218] leading-[1.12]">
              Lo que la tierra ya{' '}
              <span
                className="italic font-normal text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                sabía.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#243527]/80 max-w-lg leading-relaxed">
            Mucho antes de los laboratorios, ya había manos que sabían qué
            planta cuidaba la piel y cuál fortalecía el cabello. En Claurea
            recogemos ese conocimiento y lo trabajamos con química limpia, en
            lotes pequeños, para que llegue a ti en cada gota.
          </p>
        </div>

        {/* Grilla de 4 Tarjetas: Tradición -> Hoy en Claurea */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {ANCESTRAL_INGREDIENTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-[#F7F6F1] p-7 sm:p-9 border border-[#1C2B1E]/10 shadow-[0_14px_40px_rgba(28,43,30,0.04)] transition-colors duration-300 hover:border-[#37533B]/35"
            >
              <div>
                {/* Cabecera de la tarjeta */}
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#1C2B1E]/10">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#162218]">
                      {item.name}
                    </h3>
                    <p
                      className="mt-0.5 text-sm italic text-[#37533B]"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {item.latinName}
                    </p>
                  </div>

                  <span
                    className="text-sm italic text-[#243527]/45 shrink-0"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {item.index}.
                  </span>
                </div>

                {/* Bloque de Tradición y Puente a la Ciencia */}
                <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                      ¿Quién lo usaba?
                    </dt>
                    <dd className="mt-1 text-[#243527]/85">{item.whoUsedIt}</dd>
                  </div>

                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                      ¿Para qué?
                    </dt>
                    <dd className="mt-1 text-[#243527]/85">{item.whatFor}</dd>
                  </div>

                  <div className="pt-4 border-t border-[#1C2B1E]/10">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1C2B1E]">
                      Hoy en Claurea
                    </dt>
                    <dd className="mt-1 text-[#162218] font-medium">
                      {item.todayInClaurea}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Pie de tarjeta con enlace al producto */}
              <div className="mt-7 pt-4 border-t border-[#1C2B1E]/10 flex items-center justify-between gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#243527]/60">
                  Presente en
                </span>
                <a
                  href={item.productHref}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#37533B] hover:text-[#1C2B1E] transition-colors"
                >
                  <span>{item.productLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Cierre de la sección (puente hacia productos) */}
        <div className="mt-16 md:mt-20 pt-12 border-t border-[#1C2B1E]/15 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <p
            className="text-xl sm:text-2xl italic text-[#162218] max-w-2xl leading-snug"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            “Ese saber no se quedó en el pasado. Hoy vive, afinado con ciencia
            limpia, en cada gota de Claurea.”
          </p>

          <a
            href="/page/productos"
            className="group shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C2B1E] px-8 py-4 text-sm font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-all duration-300"
          >
            <span>Ver productos</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}