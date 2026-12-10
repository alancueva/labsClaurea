'use client';

import React, { useState } from 'react';
import {
  Search,
  ArrowUpRight,
  ArrowLeft,
  Check,
  SlidersHorizontal,
} from 'lucide-react';

// En tu proyecto Next.js local puedes descomentar Link para navegación SPA:
// import Link from 'next/link';

export interface BotanicalIngredient {
  id: string;
  slug: string;
  index: string;
  name: string;
  latinName: string;
  category: 'Mantecas & Ceras' | 'Aceites Prensados' | 'Activos & Extractos';
  shortDesc: string;
  fullDesc: string;
  chemistryDetail: string;
  extractionOrigin: string;
  benefits: string[];
  usedInProducts: Array<{
    name: string;
    slug: string;
  }>;
  imageUrl: string;
}

export const CLAUREA_INGREDIENTS: BotanicalIngredient[] = [
  {
    id: 'cacao',
    slug: 'manteca-de-cacao',
    index: '01',
    name: 'Manteca de Cacao Virgen',
    latinName: 'Theobroma cacao Seed Butter',
    category: 'Mantecas & Ceras',
    shortDesc: 'Nutrición lipídica profunda y escudo protector contra el clima.',
    fullDesc:
      'Extraída mediante prensado mecánico de granos de cacao seleccionados sin refinar ni desodorizar químicamente. Su punto de fusión coincide con la temperatura corporal (34 °C - 36 °C), permitiéndole fundirse al contacto con los labios y crear una barrera respirable que evita la pérdida de agua transepidérmica.',
    chemistryDetail:
      'Rica en ácidos grasos saturados e insaturados (ácido oleico 35%, ácido esteárico 34%, ácido palmítico 25%) y polifenoles antioxidantes naturales.',
    extractionOrigin: 'Prensado en frío de semillas orgánicas de cacao.',
    benefits: [
      'Repara microfisuras y resequedad extrema en labios',
      'Forma una película protectora natural sin petrolatos',
      'Aporta elasticidad y suavidad inmediata',
    ],
    usedInProducts: [
      { name: 'Bálsamo Labial Reparador', slug: 'balsamo-labial' },
    ],
    imageUrl:
      '/manteca-de-cacao.png',
  },
  {
    id: 'vitE',
    slug: 'vitamina-e-natural',
    index: '02',
    name: 'Vitamina E (Tocoferol Puro)',
    latinName: 'Tocopherol · Origen Vegetal',
    category: 'Activos & Extractos',
    shortDesc: 'El escudo antioxidante celular que preserva la pureza.',
    fullDesc:
      'Activo liposoluble esencial obtenido de aceites vegetales no modificados genéticamente. En nuestras fórmulas cumple una doble función: protege las membranas celulares de la piel frente al estrés oxidativo y estabiliza naturalmente los aceites vegetales evitando su oxidación sin recurrir a conservantes sintéticos.',
    chemistryDetail:
      'Mezcla concentrada de alfa, beta, gamma y delta-tocoferoles de alta biodisponibilidad dérmica.',
    extractionOrigin: 'Destilación molecular de fuentes vegetales puras.',
    benefits: [
      'Neutraliza radicales libres provocados por el sol y la contaminación',
      'Favorece la regeneración de tejidos cutáneos debilitados',
      'Conservante antioxidante natural de grado cosmético',
    ],
    usedInProducts: [
      { name: 'Bálsamo Labial Reparador', slug: 'balsamo-labial' },
      {
        name: 'Sérum Pestañas & Cejas',
        slug: 'serum-pestanas-cejas',
      },
      {
        name: 'Sérum Reparador Capilar',
        slug: 'serum-reparador-capilar',
      },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'glicerina',
    slug: 'glicerina-vegetal',
    index: '03',
    name: 'Glicerina Vegetal Pura',
    latinName: 'Glycerin · Grado Farmacéutico',
    category: 'Activos & Extractos',
    shortDesc: 'Humectante higroscópico que retiene el agua en la piel.',
    fullDesc:
      'Compuesto trihidroxilado de origen 100% vegetal que actúa como un imán molecular de hidratación. Atrae moléculas de agua hacia las capas superficiales de la mucosa labial y trabaja en sinergia con la manteca de cacao para mantener un equilibrio hídrico duradero.',
    chemistryDetail:
      'Poliol vegetal de pureza >99.5% libre de derivados petroquímicos o animales.',
    extractionOrigin: 'Saponificación limpia de aceites vegetales puros.',
    benefits: [
      'Retiene la humedad ambiental sobre la piel de forma sostenida',
      'Suaviza la textura áspera sin dejar sensación pesada',
      'Potencia la absorción de los lípidos botánicos',
    ],
    usedInProducts: [
      { name: 'Bálsamo Labial Reparador', slug: 'balsamo-labial' },
    ],
    imageUrl:
      '/gicerina-vegetal.png',
  },
  {
    id: 'mica',
    slug: 'mica-vegetal-mineral',
    index: '04',
    name: 'Mica Vegetal & Mineral Pura',
    latinName: 'Mica · Pigmento Natural Ético',
    category: 'Activos & Extractos',
    shortDesc: 'Luminosidad sutil y acabado sedoso libre de colorantes sintéticos.',
    fullDesc:
      'Seleccionamos mica de origen ético y trazable libre de metales pesados y microplásticos. Aporta un reflejo nacarado ultra fino que realza el tono natural de los labios con una sensación aterciopelada al deslizar el bálsamo.',
    chemistryDetail:
      'Silicatos laminares naturales purificados y micronizados para una dispersión uniforme sin partículas abrasivas.',
    extractionOrigin: 'Minería responsable certificada libre de trabajo infantil.',
    benefits: [
      'Aporta brillo saludable natural sin carmín ni tintes artificiales',
      'Mejora el deslizamiento suave del bálsamo sobre los labios',
      '100% libre de microplásticos y glitters sintéticos',
    ],
    usedInProducts: [
      { name: 'Bálsamo Labial Reparador', slug: 'balsamo-labial' },
    ],
    imageUrl:
      '/mica-vegetal-en-polvo.png',
  },
  {
    id: 'ricino',
    slug: 'aceite-de-ricino',
    index: '05',
    name: 'Aceite de Ricino',
    latinName: 'Ricinus communis Seed Oil',
    category: 'Aceites Prensados',
    shortDesc: 'Fortalecedor folicular rico en ácido ricinoleico.',
    fullDesc:
      'Pilar fundamental de nuestros tratamientos para pestañas, cejas y cuero cabelludo. Su alta viscosidad natural permite recubrir cada fibra capilar con una película protectora que reduce el quiebre mecánico y nutre el folículo desde la raíz.',
    chemistryDetail:
      'Contiene cerca del 90% de ácido ricinoleico (ácido graso omega-9 hidroxilado) con propiedades calmantes y densificadoras.',
    extractionOrigin: 'Primera extracción en frío de semillas de Ricinus communis.',
    benefits: [
      'Fortalece el anclaje del folículo en pestañas, cejas y raíz capilar',
      'Engrosa visualmente la hebra y reduce el quiebre al desmaquillar',
      'Aporta brillo intenso y flexibilidad natural',
    ],
    usedInProducts: [
      {
        name: 'Sérum Pestañas & Cejas',
        slug: 'serum-pestanas-cejas',
      },
      {
        name: 'Sérum Reparador Capilar',
        slug: 'serum-reparador-capilar',
      },
    ],
    imageUrl:
      '/aceite-de-ricino.png',
  },
  {
    id: 'jojoba',
    slug: 'aceite-de-jojoba',
    index: '06',
    name: 'Aceite de Jojoba Dorado',
    latinName: 'Simmondsia chinensis Seed Oil',
    category: 'Aceites Prensados',
    shortDesc: 'Cera líquida biomimética de absorción inmediata.',
    fullDesc:
      'Desde el punto de vista químico, la jojoba no es un triglicérido común sino un éster líquido cuya estructura molecular es prácticamente idéntica al sebo humano. Esto le permite penetrar con ligereza en la piel y el cuero cabelludo sin obstruir los poros ni dejar residuo graso.',
    chemistryDetail:
      'Ésteres cerosos lineales de cadena larga acompañados de ceramidas vegetales y vitamina E endógena.',
    extractionOrigin: 'Prensado en frío de semillas de arbustos del desierto.',
    benefits: [
      'Equilibra la producción sebácea del cuero cabelludo',
      'Reemplaza a las siliconas sintéticas sellando la cutícula capilar',
      'Hipoalergénico y seguro para el contorno ocular sensible',
    ],
    usedInProducts: [
      {
        name: 'Sérum Pestañas & Cejas',
        slug: 'serum-pestanas-cejas',
      },
      {
        name: 'Sérum Reparador Capilar',
        slug: 'serum-reparador-capilar',
      },
    ],
    imageUrl:
      '/aceite-de-jojoba.jpg',
  },
  {
    id: 'romero',
    slug: 'esencia-de-romero',
    index: '07',
    name: 'Esencia & Oleato de Romero',
    latinName: 'Salvia rosmarinus Leaf Extract & Oil',
    category: 'Activos & Extractos',
    shortDesc: 'Estimulante botánico de la microcirculación folicular.',
    fullDesc:
      'Combinamos la maceración lenta de hojas frescas de romero con su esencia pura destilada por arrastre de vapor. Este activo revitaliza el cuero cabelludo y los folículos de cejas y pestañas, favoreciendo una mejor oxigenación y un entorno limpio para el crecimiento.',
    chemistryDetail:
      'Rico en ácido carnósico, ácido rosmarínico, 1,8-cineol y alfa-pineno con acción antioxidante y purificante.',
    extractionOrigin:
      'Maceración artesanal de 4 semanas y destilación por vapor.',
    benefits: [
      'Estimula la microcirculación periférica en la raíz capilar',
      'Ayuda a prevenir la caída por debilitamiento folicular',
      'Propiedades purificantes y antioxidantes naturales',
    ],
    usedInProducts: [
      {
        name: 'Sérum Pestañas & Cejas',
        slug: 'serum-pestanas-cejas',
      },
      {
        name: 'Sérum Reparador Capilar',
        slug: 'serum-reparador-capilar',
      },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85',
  },
];

interface HerbarioBotanicoProps {
  /**
   * Si se pasa `ingredientSlug` (ej. desde /page/formulas/[slug]),
   * renderiza la ficha individual optimizada para SEO de ese activo.
   * Si se omite, renderiza el Herbario Completo interactivo.
   */
  ingredientSlug?: string;
}

export default function HerbarioBotanico({
  ingredientSlug,
}: HerbarioBotanicoProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeId, setActiveId] = useState<string>(CLAUREA_INGREDIENTS[0].id);

  // =========================================================================
  // MODO A: PÁGINA INDIVIDUAL DE INGREDIENTE (SEO DEDICADO POR SLUG)
  // =========================================================================
  if (ingredientSlug) {
    const ingredient =
      CLAUREA_INGREDIENTS.find((item) => item.slug === ingredientSlug) ||
      CLAUREA_INGREDIENTS[0];

    const otherIngredients = CLAUREA_INGREDIENTS.filter(
      (item) => item.slug !== ingredient.slug
    ).slice(0, 3);

    return (
      <article className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
        {/* Breadcrumb SEO */}
        <div className="pt-24 md:pt-28 pb-5 px-6 md:px-12 border-b border-[#1C2B1E]/10">
          <div className="mx-auto max-w-7xl flex items-center justify-between text-xs text-[#243527]/70">
            <a
              href="/page/formulas"
              className="inline-flex items-center gap-1.5 font-medium text-[#1C2B1E] hover:text-[#37533B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al Herbario Botánico</span>
            </a>
            <span className="uppercase tracking-[0.2em] text-[#37533B]">
              Ficha N.º {ingredient.index} · {ingredient.category}
            </span>
          </div>
        </div>

        {/* Contenido Principal del Ingrediente */}
        <header className="mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                {ingredient.category}
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#162218] leading-[1.1]">
                {ingredient.name}
              </h1>
              <p
                className="mt-2 text-lg italic text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {ingredient.latinName}
              </p>

              <p className="mt-6 text-base sm:text-lg text-[#243527]/85 leading-relaxed">
                {ingredient.fullDesc}
              </p>

              {/* Ficha Química */}
              <div className="mt-8 rounded-2xl bg-[#EFECE3] p-6 border border-[#1C2B1E]/10 space-y-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                    Composición Química Activa
                  </p>
                  <p className="mt-1 text-sm text-[#1C2B1E] leading-relaxed">
                    {ingredient.chemistryDetail}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1C2B1E]/10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                    Origen & Extracción
                  </p>
                  <p className="mt-1 text-sm text-[#243527]/80">
                    {ingredient.extractionOrigin}
                  </p>
                </div>
              </div>

              {/* Beneficios */}
              <div className="mt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#37533B] mb-4">
                  Acción Comprobada en Piel y Cabello
                </h2>
                <ul className="space-y-2.5">
                  {ingredient.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#1C2B1E]"
                    >
                      <Check className="h-4 w-4 text-[#37533B] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Productos que lo contienen */}
              <div className="mt-10 pt-8 border-t border-[#1C2B1E]/12">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#243527]/65 mb-3">
                  Presente en nuestras fórmulas:
                </p>
                <div className="flex flex-wrap gap-3">
                  {ingredient.usedInProducts.map((prod) => (
                    <a
                      key={prod.slug}
                      href={`/page/productos/${prod.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2B1E] px-5 py-2.5 text-xs font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-colors"
                    >
                      <span>{prod.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Fotografía del Ingrediente */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-[#EAE8DF] aspect-[4/5] shadow-[0_24px_60px_rgba(28,43,30,0.1)]">
                <img
                  src={ingredient.imageUrl}
                  alt={ingredient.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Otros Activos Relacionados */}
        <section className="py-20 px-6 md:px-12 border-t border-[#1C2B1E]/12">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-semibold text-[#162218] mb-10">
              Explora otros activos de nuestro{' '}
              <span
                className="italic font-normal text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                herbario botánico.
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherIngredients.map((item) => (
                <a
                  key={item.id}
                  href={`/page/formulas/${item.slug}`}
                  className="group block"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EAE8DF] mb-4">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#37533B] font-semibold">
                    {item.index} · {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[#162218] group-hover:text-[#37533B] transition-colors">
                    {item.name}
                  </h3>
                </a>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  // =========================================================================
  // MODO B: ÍNDICE GENERAL INTERACTIVO DEL HERBARIO (7 INGREDIENTES)
  // =========================================================================
  const categories = [
    'Todos',
    'Mantecas & Ceras',
    'Aceites Prensados',
    'Activos & Extractos',
  ];

  const filteredIngredients = CLAUREA_INGREDIENTS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Todos' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.latinName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.benefits.some((b) =>
        b.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const featuredIngredient =
    filteredIngredients.find((i) => i.id === activeId) ||
    filteredIngredients[0] ||
    CLAUREA_INGREDIENTS[0];

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. CABECERA EDITORIAL & BUSCADOR DE ACTIVOS
      ===================================================================== */}
      <header className="pt-28 pb-14 md:pt-36 md:pb-20 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1C2B1E]/15 bg-white/65 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#37533B]" />
                <span>Herbario & Glosario Botánico · 7 Activos Puros</span>
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Transparencia radical en cada{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  ingrediente.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#243527]/80 max-w-md leading-relaxed">
              Explora la química, origen y función biológica de los 7 activos
              botánicos que dan vida a las fórmulas de Claurea.
            </p>
          </div>

          {/* Barra de Filtros y Búsqueda */}
          <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#243527]/60 mr-2">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Familia:
              </span>
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C2B1E] text-[#F7F6F1]'
                        : 'bg-white/65 text-[#1C2B1E]/80 border border-[#1C2B1E]/12 hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="h-4 w-4 text-[#37533B] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar activo o beneficio..."
                className="w-full rounded-full bg-white/80 border border-[#1C2B1E]/15 pl-10 pr-4 py-2 text-xs text-[#1C2B1E] placeholder-[#243527]/55 focus:outline-none focus:ring-2 focus:ring-[#37533B]/30"
              />
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. EXPLORADOR INTERACTIVO DE DOBLE COLUMNA (ÍNDICE + VISOR DE FICHA)
      ===================================================================== */}
      <main className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-24">
        {filteredIngredients.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg text-[#243527]/75">
              No encontramos ingredientes que coincidan con “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todos');
              }}
              className="mt-4 rounded-full bg-[#1C2B1E] px-6 py-2.5 text-xs font-medium text-white cursor-pointer"
            >
              Mostrar los 7 activos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* COLUMNA IZQUIERDA: ÍNDICE NUMERADO DE LOS 7 INGREDIENTES (5 cols) */}
            <div className="lg:col-span-5 divide-y divide-[#1C2B1E]/12 border-y border-[#1C2B1E]/12">
              {filteredIngredients.map((item) => {
                const isSelected = item.id === featuredIngredient.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveId(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(item.id);
                      }
                    }}
                    className={`py-6 px-4 transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#EFECE3] rounded-2xl my-1 border-transparent'
                        : 'hover:bg-white/45'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-sm italic ${
                          isSelected
                            ? 'text-[#37533B] font-semibold'
                            : 'text-[#243527]/45'
                        }`}
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                        }}
                      >
                        {item.index}.
                      </span>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#37533B] font-semibold block">
                          {item.category}
                        </span>
                        <h2 className="mt-1 text-xl font-semibold text-[#162218]">
                          {item.name}
                        </h2>
                        <p
                          className="text-xs italic text-[#243527]/65 mt-0.5"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {item.latinName}
                        </p>
                        <p className="mt-2 text-xs text-[#243527]/80 leading-relaxed">
                          {item.shortDesc}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-[#1C2B1E] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#1C2B1E]/30'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* COLUMNA DERECHA: FICHA TÉCNICA EXPANDIDA Y VISUAL DEL ACTIVO (7 cols) */}
            <section
              aria-live="polite"
              className="lg:col-span-7 lg:sticky lg:top-28 rounded-3xl bg-white/80 border border-[#1C2B1E]/12 overflow-hidden shadow-[0_24px_60px_rgba(28,43,30,0.06)]"
            >
              {/* Fotografía Fiel a la Fórmula */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE8DF]">
                <img
                  key={featuredIngredient.id}
                  src={featuredIngredient.imageUrl}
                  alt={featuredIngredient.name}
                  className="h-full w-full object-cover transition-all duration-700"
                />
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="rounded-full bg-[#1C2B1E]/90 backdrop-blur-md px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F6F1]">
                    Activo {featuredIngredient.index} / 07
                  </span>
                  <span className="rounded-full bg-[#F7F6F1]/90 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1C2B1E]">
                    {featuredIngredient.category}
                  </span>
                </div>
              </div>

              {/* Contenido Técnico Detallado */}
              <div className="p-8 sm:p-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-[#1C2B1E]/10">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#162218]">
                      {featuredIngredient.name}
                    </h3>
                    <p
                      className="text-sm italic text-[#37533B] mt-1"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                      }}
                    >
                      {featuredIngredient.latinName}
                    </p>
                  </div>

                  {/* Enlace a página individual SEO del activo */}
                  {/* <a
                    href={`/page/formulas/${featuredIngredient.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#37533B] hover:text-[#1C2B1E] underline underline-offset-4 shrink-0"
                  >
                    <span>Ficha individual</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a> */}
                </div>

                {/* Descripción Profunda */}
                <p className="mt-6 text-sm sm:text-base text-[#243527]/85 leading-relaxed">
                  {featuredIngredient.fullDesc}
                </p>

                {/* Perfil Químico y Origen */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F5F4EF] p-5 border border-[#1C2B1E]/8">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                      Perfil Químico Activo
                    </p>
                    <p className="mt-1.5 text-xs text-[#1C2B1E] leading-relaxed">
                      {featuredIngredient.chemistryDetail}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                      Extracción & Origen
                    </p>
                    <p className="mt-1.5 text-xs text-[#243527]/80 leading-relaxed">
                      {featuredIngredient.extractionOrigin}
                    </p>
                  </div>
                </div>

                {/* Beneficios Clave */}
                <div className="mt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B] mb-3">
                    Propiedades Funcionales
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {featuredIngredient.benefits.map((benefit, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-[#EFECE3]/60 p-3.5 text-xs text-[#1C2B1E] leading-relaxed flex items-start gap-2"
                      >
                        <Check className="h-3.5 w-3.5 text-[#37533B] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Productos donde se utiliza */}
                <div className="mt-8 pt-6 border-t border-[#1C2B1E]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#243527]/65">
                    Formulado en:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {featuredIngredient.usedInProducts.map((prod) => (
                      <a
                        key={prod.slug}
                        href={`/page/productos/${prod.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2B1E] px-4 py-2 text-xs font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-colors"
                      >
                        <span>{prod.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}