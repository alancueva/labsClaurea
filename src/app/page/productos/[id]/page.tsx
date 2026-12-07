'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Minus,
  Check,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';

// En tu proyecto Next.js local, descomenta tu contexto real de carrito y Link:
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface ActiveIngredient {
  name: string;
  origin: string;
  role: string;
}

interface ProductBenefit {
  metric: string;
  title: string;
  description: string;
}

interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductDetail {
  id: number;
  slug: string;
  title: string;
  name: string;
  subtitle: string;
  price: number;
  volume: string;
  category: string;
  tag?: string;
  shortDescription: string;
  fullDescription: string;
  formulaSummary: string;
  sensoryProfile: {
    aroma: string;
    absorption: string;
    finish: string;
  };
  benefits: ProductBenefit[];
  actives: ActiveIngredient[];
  howToUse: string[];
  faqs: ProductFAQ[];
  specifications: {
    ph: string;
    texture: string;
    shelfLife: string;
    packaging: string;
  };
  images: string[];
}

export const CLAUREA_PRODUCTS: ProductDetail[] = [
  {
    id: 1,
    slug: 'balsamo-labial',
    title: 'Bálsamo',
    name: 'Bálsamo Labial Reparador',
    subtitle: 'Ceras puras & manteca de cacao sin refinar',
    price: 14.0,
    volume: '10 g / 0.35 oz',
    category: 'Cuidado Labial',
    tag: 'Best Seller',
    shortDescription:
      'Nuestro producto estrella nacido de la química pura. Hidratación profunda que repara la barrera labial sin petrolatos.',
    fullDescription:
      'Formulado desde nuestro primer lote en 2023, este bálsamo crea una película lipídica respirable que sella la humedad natural de los labios frente al viento, el sol y la resequedad, dejando un acabado sedoso y saludable sin sensación pegajosa.',
    formulaSummary:
      'Manteca de cacao, vitamina E (tocoferol natural), glicerina vegetal y mica mineral pura. 0% petrolatos, ceras sintéticas ni fragancias artificiales.',
    sensoryProfile: {
      aroma: 'Notas suaves y cálidas de cacao virgen natural sin perfumes añadidos',
      absorption: 'Fusión inmediata al contacto con la temperatura corporal',
      finish: 'Brillo saludable satinado, cero sensación grasa o pegajosa',
    },
    benefits: [
      {
        metric: '01 · Barrera Lipídica',
        title: 'Reparación Celular Profunda',
        description:
          'Los ácidos grasos de la manteca de cacao restauran microfisuras desde las primeras aplicaciones.',
      },
      {
        metric: '02 · Retención Hídrica',
        title: 'Hidratación Prolongada',
        description:
          'La glicerina vegetal captura la humedad ambiental mientras los lípidos evitan la pérdida transepidérmica.',
      },
      {
        metric: '03 · Pureza Total',
        title: 'Seguro para Uso Diario',
        description:
          'Sin derivados del petróleo ni siliconas; apto para labios sensibles expuestos a climas secos o soleados.',
      },
    ],
    actives: [
      {
        name: 'Manteca de Cacao Virgen',
        origin: 'Theobroma cacao · Prensado en frío',
        role: 'Rica en ácidos oleico y esteárico; suaviza grietas y restaura la elasticidad.',
      },
      {
        name: 'Vitamina E Natural (Tocoferol)',
        origin: 'Origen vegetal no-GMO',
        role: 'Antioxidante liposoluble que protege frente al estrés oxidativo diario.',
      },
      {
        name: 'Glicerina Botánica',
        origin: 'Derivado de aceites vegetales',
        role: 'Atrae y retiene agua en las capas superficiales de la mucosa labial.',
      },
    ],
    howToUse: [
      'Aplica una capa uniforme directamente sobre los labios limpios las veces que sea necesario durante el día.',
      'Úsalo como mascarilla nocturna aplicando una capa ligeramente más generosa antes de dormir para despertar con los labios renovados.',
    ],
    faqs: [
      {
        question: '¿Contiene vaselina, parafina o derivados del petróleo?',
        answer:
          'No. A diferencia de los bálsamos convencionales que solo crean una capa oclusiva artificial, nuestra fórmula utiliza exclusivamente manteca de cacao virgen y activos vegetales que nutren realmente la piel.',
      },
      {
        question: '¿Puedo aplicarlo antes del maquillaje labial?',
        answer:
          'Sí. Aplica una capa fina 3 minutos antes de tu labial habitual para preparar y suavizar la superficie sin alterar el color.',
      },
      {
        question: '¿Cómo debo conservarlo en climas cálidos?',
        answer:
          'Al estar libre de ceras sintéticas endurecedoras, recomendamos mantenerlo alejado de la luz solar directa o fuentes de calor intenso para preservar su textura óptima.',
      },
    ],
    specifications: {
      ph: 'Anhidro (Libre de agua)',
      texture: 'Bálsamo fundente no pegajoso',
      shelfLife: '12 meses tras apertura',
      packaging: 'Envase reciclable libre de BPA',
    },
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1100&q=85',
    ],
  },
  {
    id: 2,
    slug: 'serum-pestanas-cejas',
    title: 'Sérum Pestañas y Cejas',
    name: 'Sérum Fortalecedor Pestañas & Cejas',
    subtitle: 'Complejo lipídico prensado en frío de alta densidad',
    price: 29.0,
    volume: '10 ml / 0.34 fl. oz',
    category: 'Ojos y Cejas',
    tag: '100% Vegano',
    shortDescription:
      'Nutrición folicular concentrada para pestañas y cejas. Revitaliza, fortalece y realza tu mirada de forma natural.',
    fullDescription:
      'Una sinergia anhidra de aceites vegetales de bajo peso molecular diseñada para penetrar el folículo piloso sin irritar la zona periocular. Aporta densidad, flexibilidad y brillo natural desde las primeras semanas de uso constante.',
    formulaSummary:
      'Aceite de ricino virgen, aceite de jojoba dorado, oleato artesanal de romero y vitamina E pura. Libre de prostaglandinas sintéticas.',
    sensoryProfile: {
      aroma: 'Herbal tenue procedente de la maceración natural de romero',
      absorption: 'Ligera y controlada; no migra hacia el interior del ojo',
      finish: 'Fibra flexible, brillante y sin residuos blancos',
    },
    benefits: [
      {
        metric: '01 · Anclaje Folicular',
        title: 'Menor Caída al Desmaquillar',
        description:
          'El ácido ricinoleico recubre y flexibiliza la fibra capilar, evitando el quiebre mecánico diario.',
      },
      {
        metric: '02 · Densidad Visible',
        title: 'Cejas y Pestañas Pobladas',
        description:
          'El oleato de romero revitaliza el folículo dormido aportando grosor y vitalidad natural.',
      },
      {
        metric: '03 · Cero Irritación',
        title: 'Libre de Prostaglandinas',
        description:
          'No oscurece el párpado ni irrita ojos sensibles; 100% nutrición botánica pura.',
      },
    ],
    actives: [
      {
        name: 'Aceite de Ricino Prensado en Frío',
        origin: 'Ricinus communis · 90% Ácido Ricinoleico',
        role: 'Recubre y fortalece cada fibra capilar, reduciendo el quiebre al desmaquillar.',
      },
      {
        name: 'Aceite de Jojoba Orgánico',
        origin: 'Simmondsia chinensis',
        role: 'Éster líquido idéntico al sebo natural; equilibra y aporta ligereza sin obstruir.',
      },
      {
        name: 'Oleato Botánico de Romero',
        origin: 'Maceración lenta de 4 semanas',
        role: 'Estimula la vitalidad del folículo y promueve un crecimiento más fuerte.',
      },
    ],
    howToUse: [
      'Con el rostro limpio y libre de maquillaje, retira el exceso de producto del aplicador en el borde del frasco.',
      'Desliza suavemente sobre la línea superior de las pestañas (como un delineador) y peina las cejas siguiendo su dirección natural.',
      'Aplicar preferentemente por la noche antes de descansar.',
    ],
    faqs: [
      {
        question: '¿En cuánto tiempo se perciben los resultados?',
        answer:
          'Con aplicación nocturna constante, notarás mayor flexibilidad y menor caída en las primeras 2 semanas, y mayor densidad visible entre las semanas 4 y 6.',
      },
      {
        question: '¿Es compatible con extensiones de pestañas o laminado de cejas?',
        answer:
          'Para laminado de cejas es ideal como tratamiento nutritivo posterior. Si usas extensiones de pestañas, aplícalo únicamente en cejas para no debilitar el adhesivo sintético.',
      },
    ],
    specifications: {
      ph: 'Anhidro · Oftalmológicamente suave',
      texture: 'Aceite sedoso de rápida absorción',
      shelfLife: '12 meses tras apertura',
      packaging: 'Frasco de vidrio ámbar protector UV',
    },
    images: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1100&q=85',
    ],
  },
  {
    id: 3,
    slug: 'serum-reparador-capilar',
    title: 'Sérum Reparador Capilar',
    name: 'Sérum Reparador Capilar & Raíz',
    subtitle: 'Bio-activos botánicos para cuero cabelludo y fibra',
    price: 52.0,
    volume: '30 ml / 1.0 fl. oz',
    category: 'Cuero Cabelludo',
    tag: '100% Vegano',
    shortDescription:
      'Tratamiento concentrado que actúa directamente en la raíz del cabello para equilibrar, nutrir y devolver brillo natural.',
    fullDescription:
      'Desarrollado con rigor químico para tratar tanto el cuero cabelludo debilitado como las puntas resecas. Su mezcla equilibrada de ácidos grasos esenciales y esencia pura de romero revitaliza la fibra sin siliconas que asfixien el cabello.',
    formulaSummary:
      'Aceite de ricino, aceite de jojoba, esencia pura de romero y vitamina E. Fórmula vegana libre de siliconas, sulfatos y parabenos.',
    sensoryProfile: {
      aroma: 'Fresco y revitalizante de esencia pura de romero botánico',
      absorption: 'Penetra en el cuero cabelludo sin apelmazar la raíz tras el lavado',
      finish: 'Cutícula sellada, control de frizz y brillo espejo natural',
    },
    benefits: [
      {
        metric: '01 · Estímulo en Raíz',
        title: 'Cuero Cabelludo Equilibrado',
        description:
          'El masaje con esencia de romero activa la microcirculación folicular y calma la resequedad.',
      },
      {
        metric: '02 · Sellado de Cutícula',
        title: 'Adiós Puntas Abiertas y Frizz',
        description:
          'Los ésteres de jojoba reemplazan a las siliconas sintéticas devolviendo elasticidad real.',
      },
      {
        metric: '03 · Doble Uso',
        title: 'Pre-lavado y Acabado Diario',
        description:
          'Funciona tanto como tratamiento intensivo en raíz como elixir de brillo en medios y puntas.',
      },
    ],
    actives: [
      {
        name: 'Esencia Pura de Romero',
        origin: 'Salvia rosmarinus · Destilación por arrastre',
        role: 'Activa la microcirculación del cuero cabelludo y purifica de forma natural.',
      },
      {
        name: 'Complejo Ricino & Jojoba',
        origin: 'Prensado en frío de primera extracción',
        role: 'Sella la cutícula abierta, controla el frizz y aporta luminosidad inmediata.',
      },
      {
        name: 'Vitamina E Antioxidante',
        origin: 'Tocoferol natural concentrado',
        role: 'Protege la fibra capilar frente al calor y la radiación ambiental.',
      },
    ],
    howToUse: [
      'En raíz (Pre-lavado): Aplica 5 a 8 gotas directamente sobre el cuero cabelludo, masajea con las yemas de los dedos durante 3 minutos y deja actuar 30 minutos antes de lavar.',
      'En puntas (Acabado): Calienta 2 gotas entre las palmas y distribuye de medios a puntas sobre el cabello húmedo o seco.',
    ],
    faqs: [
      {
        question: '¿Deja el cabello grasoso si tengo raíz mixta?',
        answer:
          'No. Como tratamiento pre-lavado se retira fácilmente con tu shampoo habitual dejando la raíz suelta y oxigenada. Para acabado diario, bastan 1 a 2 gotas solo en las puntas.',
      },
      {
        question: '¿Es apto para cabello teñido o con alisados?',
        answer:
          'Totalmente. Al ser 100% libre de sulfatos, alcoholes secantes y siliconas oclusivas, prolonga la hidratación y el brillo en cabellos tratados químicamente.',
      },
    ],
    specifications: {
      ph: 'Anhidro · Libre de siliconas',
      texture: 'Elixir ligero de alto rendimiento',
      shelfLife: '12 meses tras apertura',
      packaging: 'Gotero de vidrio ámbar con pipeta precisa',
    },
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1100&q=85',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1100&q=85',
    ],
  },
];

interface ProductDetailPageProps {
  /** Parámetro dinámico recibido desde la ruta: /page/productos/[slug] */
  slug?: string;
}

export default function ProductDetailPage({
  slug = 'balsamo-labial',
}: ProductDetailPageProps) {
  const { id } = useParams();
  // En tu proyecto Next.js local conecta tu contexto:
  const { addToCart } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [openAccordion, setOpenAccordion] = useState<
    'actives' | 'usage' | 'specs' | null
  >('actives');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Búsqueda estricta por el slug de la ruta
  const product =
    CLAUREA_PRODUCTS.find((p) => p.slug === id) || CLAUREA_PRODUCTS[0];

  const complementaryProducts = CLAUREA_PRODUCTS.filter(
    (p) => p.slug !== product.slug
  );

  const formatPrecio = (precio: number): string => {
    return precio.toLocaleString('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const handleAddToCart = () => {
    // Integración con tu CartContext respetando la cantidad seleccionada:
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        category: product.category,
        rating: 5,
        reviews: 0,
        description: product.shortDescription,
        details: product.formulaSummary,
        image: product.images[0],
      });
    }

    // setIsAdded(true);
    // setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. BARRA DE RUTA EDITORIAL (BREADCRUMB ÚNICO DEL PRODUCTO)
      ===================================================================== */}
      <div className="pt-24 md:pt-28 pb-5 px-6 md:px-12 border-b border-[#1C2B1E]/10">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <nav
            aria-label="Ruta de navegación"
            className="flex items-center gap-2 text-xs text-[#243527]/70"
          >
            <Link
              href="/page/productos"
              className="inline-flex items-center gap-1.5 font-medium text-[#1C2B1E] hover:text-[#37533B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al catálogo</span>
            </Link>
            <span>/</span>
            <span>{product.category}</span>
            <span>/</span>
            <span className="text-[#37533B] font-medium truncate max-w-[180px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-[#243527]/50">
            Fórmula N.º 0{product.id}
          </span>
        </div>
      </div>

      {/* =====================================================================
          2. BLOQUE PRINCIPAL DE PRODUCTO (GALERÍA + COMPRA Y FICHA TÉCNICA)
      ===================================================================== */}
      <main className="mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* COLUMNA IZQUIERDA: GALERÍA DE IMÁGENES (7 columnas) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-28">
            {/* Miniaturas laterales */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0">
              {product.images.map((imgUrl, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`Ver fotografía ${idx + 1} de ${product.name}`}
                    className={`relative h-20 w-20 sm:h-24 sm:w-20 rounded-xl overflow-hidden bg-[#EAE8DF] shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-[#1C2B1E] ring-offset-2 ring-offset-[#F5F4EF]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} vista ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Fotografía Principal */}
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#EAE8DF] aspect-[4/5] shadow-[0_24px_60px_rgba(28,43,30,0.08)]">
              <img
                src={product.images[selectedImageIdx]}
                alt={product.name}
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
              {product.tag && (
                <span className="absolute top-5 left-5 rounded-full bg-[#1C2B1E]/90 backdrop-blur-md px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F6F1]">
                  {product.tag}
                </span>
              )}
            </div>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN, COMPRA Y ACORDEONES (5 columnas) */}
          <div className="lg:col-span-5">
            {/* Categoría y Presentación */}
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              <span>{product.category}</span>
              <span className="text-[#243527]/60">{product.volume}</span>
            </div>

            {/* Nombre del Producto */}
            <h1 className="mt-3 text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-tight text-[#162218] leading-[1.1]">
              {product.name}
            </h1>

            {/* Subtítulo Botánico en Serif Cursiva */}
            <p
              className="mt-2 text-lg italic text-[#37533B]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {product.subtitle}
            </p>

            {/* Precio */}
            <div className="mt-6 pb-6 border-b border-[#1C2B1E]/12 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-[#1C2B1E]">
                {formatPrecio(product.price)}
              </span>
              <span className="text-xs text-[#243527]/60">
                Impuestos incluidos · Lote fresco
              </span>
            </div>

            {/* Descripción Completa */}
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#243527]/85">
              <p>{product.fullDescription}</p>
            </div>

            {/* Resumen de Fórmula Limpia */}
            <div className="mt-6 rounded-2xl bg-[#EFECE3] p-5 border border-[#1C2B1E]/10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                Composición Base (INCI Limpio)
              </p>
              <p
                className="mt-2 text-sm italic leading-relaxed text-[#1C2B1E]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {product.formulaSummary}
              </p>
            </div>

            {/* Selector de Cantidad + Botón Principal de Compra */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between rounded-full border border-[#1C2B1E]/20 bg-white/75 px-4 py-3 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="p-1 text-[#1C2B1E] hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-semibold text-[#1C2B1E]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="p-1 text-[#1C2B1E] hover:opacity-60 transition-opacity cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-4 px-7 text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isAdded
                    ? 'bg-[#37533B] text-white'
                    : 'bg-[#1C2B1E] text-[#F7F6F1] hover:bg-[#324B35]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2]" />
                    <span>
                      {quantity > 1
                        ? `${quantity} unidades agregadas`
                        : 'Agregado a tu bolsa'}
                    </span>
                  </>
                ) : (
                  <span>
                    Añadir al carrito · {formatPrecio(product.price * quantity)}
                  </span>
                )}
              </button>
            </div>

            {/* Sellos Rápidos */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#243527]/70">
              <span>· Formulado por Química</span>
              <span>· 100% Libre de Petrolatos</span>
              <span>· Envío seguro nacional</span>
            </div>

            {/* ===============================================================
                ACORDEONES TÉCNICOS DE E-COMMERCE
            =============================================================== */}
            <div className="mt-10 border-t border-[#1C2B1E]/15 divide-y divide-[#1C2B1E]/15">
              {/* Acordeón 1: Activos Botánicos */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === 'actives' ? null : 'actives'
                    )
                  }
                  className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#162218]">
                    Activos Botánicos Clave
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#37533B] transition-transform duration-300 ${
                      openAccordion === 'actives' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openAccordion === 'actives' && (
                  <div className="pb-6 space-y-4">
                    {product.actives.map((active) => (
                      <div
                        key={active.name}
                        className="rounded-xl bg-white/60 p-4 border border-[#1C2B1E]/8"
                      >
                        <p className="text-sm font-semibold text-[#162218]">
                          {active.name}
                        </p>
                        <p
                          className="text-xs italic text-[#37533B]"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          {active.origin}
                        </p>
                        <p className="mt-1.5 text-xs text-[#243527]/80 leading-relaxed">
                          {active.role}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Acordeón 2: Ritual de Aplicación */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'usage' ? null : 'usage')
                  }
                  className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#162218]">
                    Ritual de Aplicación
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#37533B] transition-transform duration-300 ${
                      openAccordion === 'usage' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openAccordion === 'usage' && (
                  <ol className="pb-6 space-y-3 text-sm text-[#243527]/85 leading-relaxed">
                    {product.howToUse.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className="italic text-[#37533B] font-medium shrink-0"
                          style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                          }}
                        >
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {/* Acordeón 3: Especificaciones de Laboratorio */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'specs' ? null : 'specs')
                  }
                  className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#162218]">
                    Ficha Técnica & Conservación
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#37533B] transition-transform duration-300 ${
                      openAccordion === 'specs' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openAccordion === 'specs' && (
                  <dl className="pb-6 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="uppercase tracking-wider text-[#243527]/55">
                        Naturaleza
                      </dt>
                      <dd className="mt-1 font-medium text-[#162218]">
                        {product.specifications.ph}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-wider text-[#243527]/55">
                        Textura
                      </dt>
                      <dd className="mt-1 font-medium text-[#162218]">
                        {product.specifications.texture}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-wider text-[#243527]/55">
                        Vida Útil
                      </dt>
                      <dd className="mt-1 font-medium text-[#162218]">
                        {product.specifications.shelfLife}
                      </dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-wider text-[#243527]/55">
                        Envase
                      </dt>
                      <dd className="mt-1 font-medium text-[#162218]">
                        {product.specifications.packaging}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =====================================================================
          3. ACCIÓN BOTÁNICA Y PERFIL SENSORIAL (BLOQUE OSCURO #1C2B1E)
      ===================================================================== */}
      <section className="bg-[#1C2B1E] text-[#F7F6F1] py-20 md:py-28 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 md:mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8DFC6]">
                Eficacia & Experiencia en Piel
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.15]">
                Cómo actúa esta fórmula en tu{' '}
                <span
                  className="italic font-normal text-[#C8DFC6]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  rutina diaria.
                </span>
              </h2>
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#C8DFC6]/80">
              {product.name}
            </p>
          </div>

          {/* 3 Beneficios Específicos del Producto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-16 border-b border-white/15">
            {product.benefits.map((benefit, idx) => (
              <div
                key={benefit.metric}
                className={
                  idx === 1 ? 'md:border-x md:border-white/12 md:px-10' : ''
                }
              >
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8DFC6]">
                  {benefit.metric}
                </span>
                <h3 className="mt-2.5 text-xl font-medium text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm text-[#F7F6F1]/75 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Perfil Sensorial */}
          <div className="pt-14 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                Notas Olfativas
              </p>
              <p
                className="mt-2 text-base italic text-white/95"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {product.sensoryProfile.aroma}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                Absorción
              </p>
              <p
                className="mt-2 text-base italic text-white/95"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {product.sensoryProfile.absorption}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8DFC6]">
                Acabado en Piel
              </p>
              <p
                className="mt-2 text-base italic text-white/95"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {product.sensoryProfile.finish}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PREGUNTAS FRECUENTES DE LA FÓRMULA (FAQ)
      ===================================================================== */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              Transparencia de Laboratorio
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#162218]">
              Preguntas frecuentes sobre{' '}
              <span
                className="italic font-normal text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                esta fórmula.
              </span>
            </h2>
          </div>

          <div className="divide-y divide-[#1C2B1E]/15 border-y border-[#1C2B1E]/15">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-medium text-[#162218]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#37533B] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-base text-[#243527]/80 leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EXPLORA OTRAS FÓRMULAS (ENLACES EDITORIALES LIMPIOS SIN CUADROS)
      ===================================================================== */}
      <section className="py-20 md:py-24 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#1C2B1E]/15 pb-6 gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                Sinergia Botánica
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#162218]">
                También en nuestra{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  colección esencial.
                </span>
              </h2>
            </div>

            <a
              href="/page/productos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#1C2B1E] hover:text-[#37533B] transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {complementaryProducts.map((item) => (
              <a
                key={item.id}
                href={`/page/productos/${item.slug}`}
                className="group flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <div className="w-full sm:w-44 aspect-[4/5] rounded-2xl overflow-hidden bg-[#EAE8DF] shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                    {item.category} · {item.volume}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#162218] group-hover:text-[#37533B] transition-colors">
                    {item.name}
                  </h3>
                  <p
                    className="mt-1 text-sm italic text-[#37533B]"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[#243527]/75 line-clamp-2 leading-relaxed">
                    {item.shortDescription}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#1C2B1E]/12 flex items-center justify-between">
                    <span className="text-base font-semibold text-[#1C2B1E]">
                      {formatPrecio(item.price)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#37533B]">
                      <span>Ver detalle</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}