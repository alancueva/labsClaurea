'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  X,
  Check,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';

// En tu proyecto Next.js local, descomenta la siguiente línea para conectar tu carrito:
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  slug: string;
  title: string;
  name: string;
  price: string;
  category: string;
  description: string;
  details: string;
  imageUrl: string;
  tag?: string;
}

const PRODUCTS_CATALOG: Product[] = [
  {
    id: 1,
    slug: 'balsamo-labial',
    title: 'Bálsamo',
    name: 'Bálsamo Labial',
    price: '14.00',
    category: 'Cuidado Labial',
    description:
      'Nuestro producto estrella nacido de la química pura. Hidratación profunda con ingredientes 100% naturales.',
    details:
      'Formulado con Manteca de cacao, vitamina E, glicerina y mica vegetal. Sin petrolatos ni fragancias sintéticas.',
    imageUrl:
      '/productos/1766697206290.jpg',
    tag: 'Best Seller',
  },
  {
    id: 2,
    slug: 'serum-pestanas-cejas',
    title: 'Sérum Pestañas y Cejas',
    name: 'Sérum Fortalecedor',
    price: '29.00',
    category: 'Ojos y Cejas',
    description:
      'Nutrición intensa para pestañas y cejas. Revitaliza y realza tu mirada de forma vegana.',
    details:
      'Mezcla de aceites prensados en frío (Aceite de ricino, Aceite de jojoba, Oleato de romero y Vitamina E) con extractos botánicos activos.',
    // En tu proyecto Next.js local puedes volver a usar: '/productos/1766690411788.jpg'
    imageUrl:
      '/productos/1766690411788.jpg',
    tag: 'Vegano',
  },
  {
    id: 3,
    slug: 'serum-reparador-capilar',
    title: 'Sérum Reparador Capilar',
    name: 'Sérum Reparador',
    price: '52.00',
    category: 'Cuero Cabelludo',
    description:
      'La combinación perfecta para tu rutina diaria de cuidado consciente.',
    details:
      'Formulado con Aceite de ricino, aceite de jojoba, esencia de romero y vitamina E. Natural, fórmula vegana, libre de sulfatos y parabenos.',
    // En tu proyecto Next.js local puedes volver a usar: '/productos/1766690411861.jpg'
    imageUrl:
      '/productos/1766690411861.jpg',
    tag: 'Vegano',
  },
];

export default function ClaureaShop() {
  // En tu proyecto Next.js local usa:
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [addedId, setAddedId] = useState<number | null>(null);

  const categories = [
    'Todos',
    ...Array.from(new Set(PRODUCTS_CATALOG.map((p) => p.category))),
  ];

  const filteredProducts =
    activeCategory === 'Todos'
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((p) => p.category === activeCategory);

  const handleAddToCart = (product: Product) => {
    const cartProduct = {
      id: product.id,
      name: product.title,
      price: parseFloat(product.price.replace('S/. ', '').replace(',', '')),
      category: product.category,
      rating: 5,
      reviews: 0,
      description: product.description,
      details: product.details,
      image: product.imageUrl,
    };

    // Llamada real a tu contexto en Next.js:
    addToCart(cartProduct);
    //void cartProduct;

    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1600);
  };

  const anadirDesdeModal = (product: Product) => {
    handleAddToCart(product);
    setSelectedProduct(null);
  };

  const formatPrecio = (precio: number): string => {
    return precio.toLocaleString('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Cerrar modal con tecla Escape y bloquear scroll de fondo
  useEffect(() => {
    if (!selectedProduct) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProduct]);

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#37533B] selection:text-white">
      {/* =====================================================================
          1. CABECERA EDITORIAL DE CATÁLOGO
          · Apotecario Botánico
      ===================================================================== */}
      <header className="pt-28 pb-12 md:pt-36 md:pb-16 px-6 md:px-12 border-b border-[#1C2B1E]/12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                Catálogo Completo 
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#162218] leading-[1.08]">
                Nuestras fórmulas{' '}
                <span
                  className="italic font-normal text-[#37533B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  esenciales.
                </span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#243527]/80 leading-relaxed max-w-xl">
                Fórmulas botánicas desarrolladas con precisión química para el
                cuidado diario de tu piel, cabello y mirada.
              </p>
            </div>

            {/* Contador de fórmulas */}
            <div className="text-left lg:text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-[#243527]/60">
                Mostrando
              </p>
              <p className="mt-1 text-2xl font-medium text-[#1C2B1E]">
                {filteredProducts.length}{' '}
                <span
                  className="italic font-normal text-[#37533B] text-xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {filteredProducts.length === 1 ? 'fórmula' : 'fórmulas'}
                </span>
              </p>
            </div>
          </div>

          {/* Barra de Filtros por Categoría */}
          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#243527]/60 mr-2">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filtrar:
            </span>
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#1C2B1E] text-[#F7F6F1] shadow-sm'
                      : 'bg-white/60 text-[#1C2B1E]/80 border border-[#1C2B1E]/12 hover:bg-white hover:text-[#1C2B1E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* =====================================================================
          2. GRILLA DE PRODUCTOS DEL CATÁLOGO
      ===================================================================== */}
      <main className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Contenedor Fotográfico Editorial */}
                  
                  <Link href={`/page/productos/${product.slug}`} passHref>
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProduct(product);
                        }
                      }}
                      aria-label={`Ver detalles de ${product.name}`}
                      className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EAE8DF] cursor-pointer mb-6"
                    >
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 8.5rem) / 2), (max-width: 1279px) calc((100vw - 11rem) / 3), 368px"
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      {/* Etiqueta Superior (Best Seller / Vegano) */}
                      {product.tag && (
                        <div className="absolute top-4 left-4">
                          <span className="inline-block rounded-full bg-[#1C2B1E]/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F6F1]">
                            {product.tag}
                          </span>
                        </div>
                      )}

                      {/* Acción Rápida Ver Fórmula */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F6F1]/95 backdrop-blur-md px-4 py-2 text-xs font-medium text-[#1C2B1E] shadow-md">
                          <span>Ver composición</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#37533B]" />
                        </span>
                      </div>
                    </div>
                  </Link>
                  {/*  */}

                  {/* Categoría y Precio */}
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                      {product.category}
                    </span>
                    <span className="text-lg font-medium text-[#1C2B1E]">
                      {formatPrecio(Number(product.price))}
                    </span>
                  </div>

                  {/* Nombre y Descripción */}
                  <h2
                    onClick={() => setSelectedProduct(product)}
                    className="text-2xl font-semibold tracking-tight text-[#162218] hover:text-[#37533B] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#243527]/80 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Botones de Acción Inferiores */}
                <div className="mt-6 pt-5 border-t border-[#1C2B1E]/12 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'bg-[#37533B] text-white'
                        : 'bg-[#1C2B1E] text-[#F7F6F1] hover:bg-[#324B35]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2]" />
                        <span>Agregado</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 stroke-[1.8]" />
                        <span>Añadir al carrito</span>
                      </>
                    )}
                  </button>

                  {/* <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="rounded-full border border-[#1C2B1E]/20 px-4 py-3 text-xs font-medium text-[#1C2B1E] hover:bg-[#1C2B1E]/5 transition-colors cursor-pointer"
                  >
                    Detalle
                  </button> */}
                  <Link href={`/page/productos/${product.slug}`} passHref
                  className="rounded-full border border-[#1C2B1E]/20 px-4 py-3 text-xs font-medium text-[#1C2B1E] hover:bg-[#1C2B1E]/5 transition-colors cursor-pointer">
                      Detalle
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* =====================================================================
          3. MODAL EDITORIAL DE FICHA DE PRODUCTO
      ===================================================================== */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#121C14]/75 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#F7F6F1] text-[#1C2B1E] max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-white/60 flex flex-col md:flex-row"
          >
            {/* Botón Cerrar */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Cerrar ficha de producto"
              className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F1]/90 backdrop-blur-md text-[#1C2B1E] border border-[#1C2B1E]/10 hover:bg-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.6]" />
            </button>

            {/* Columna Izquierda: Fotografía */}
            <div className="md:w-1/2 bg-[#EAE8DF] relative min-h-[340px]">
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                className="h-full w-full object-cover"
              />
              {selectedProduct.tag && (
                <span className="absolute top-5 left-5 rounded-full bg-[#1C2B1E]/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F6F1]">
                  {selectedProduct.tag}
                </span>
              )}
            </div>

            {/* Columna Derecha: Composición y Compra */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
                  {selectedProduct.category}
                </span>

                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#162218]">
                  {selectedProduct.name}
                </h2>

                <p className="mt-3 text-2xl font-medium text-[#37533B]">
                  {formatPrecio(Number(selectedProduct.price))}
                </p>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#243527]/85">
                  {selectedProduct.description}
                </p>

                {/* Bloque de Composición Química / Botánica */}
                <div className="mt-6 rounded-2xl bg-[#EFECE3] p-5 border border-[#1C2B1E]/10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#37533B]">
                    Composición & Activos
                  </p>
                  <p
                    className="mt-2 text-sm italic leading-relaxed text-[#1C2B1E]/90"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {selectedProduct.details}
                  </p>
                </div>

                {/* Garantías Técnicas */}
                <div className="mt-6 pt-5 border-t border-[#1C2B1E]/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#243527]/75">
                  <span>· Calidad de Grado Químico</span>
                  <span>· 100% Libre de Petrolatos</span>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={() => anadirDesdeModal(selectedProduct)}
                  className="w-full rounded-full bg-[#1C2B1E] py-4 px-6 text-sm font-medium text-[#F7F6F1] hover:bg-[#324B35] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[2]" />
                  <span>
                    Añadir al carrito ·{' '}
                    {formatPrecio(Number(selectedProduct.price))}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          4. SECCIÓN DE GARANTÍAS EDITORIALES (SIN ÍCONOS RECARGADOS)
      ===================================================================== */}
      <section className="bg-[#1C2B1E] text-[#F7F6F1] py-20 px-6 md:px-12">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
              01 · Ética Botánica
            </span>
            <h3 className="mt-2 text-xl font-medium text-white">
              Vegano y Cruelty-Free
            </h3>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Fórmulas respetuosas con la piel y el entorno, libres de
              ingredientes de origen animal y testeo invasivo.
            </p>
          </div>

          <div className="md:border-x md:border-white/15 md:px-10">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
              02 · Rigor de Laboratorio
            </span>
            <h3 className="mt-2 text-xl font-medium text-white">
              Pureza Garantizada
            </h3>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Cada activo es seleccionado bajo criterios químicos estrictos:
              sin sulfatos, sin parabenos ni rellenos sintéticos.
            </p>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8DFC6]">
              03 · Producción Consciente
            </span>
            <h3 className="mt-2 text-xl font-medium text-white">
              Lotes Frescos Artesanales
            </h3>
            <p className="mt-2 text-sm text-[#F7F6F1]/70 leading-relaxed">
              Elaboramos en pequeñas partidas para preservar intactas las
              propiedades antioxidantes de cada aceite prensado en frío.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
