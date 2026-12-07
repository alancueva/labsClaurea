'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

// Nota para tu proyecto Next.js:
// Descomenta la siguiente línea para conectar con tu contexto real de carrito:
// import { useCart } from '@/context/CartContext';

interface Product {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  price: string;
  numericPrice: number;
  category: string;
}

const PRODUCT_DATA: Product[] = [
  {
    id: 1,
    title: 'Bálsamo Labial Reparador',
    subtitle: 'Ceras puras & aceites prensados en frío',
    description:
      'Bálsamo elaborado con ingredientes de origen natural que hidratan y protegen los labios a profundidad, restaurando la barrera cutánea.',
    // En tu proyecto Next.js puedes cambiar a '/productos/lipcare.png'
    imageUrl: `/productos/lipcare.png`,
    // imageUrl:
    //   'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
    price: 'S/. 14.00',
    numericPrice: 14.0,
    category: 'Labios',
  },
  {
    id: 2,
    title: 'Sérum Pestañas y Cejas',
    subtitle: 'Nutrición folicular concentrada',
    description:
      'Sérum elaborado con una mezcla de aceites naturales que nutren profundamente, hidratan y revitalizan pestañas y cejas desde la raíz.',
    // En tu proyecto Next.js puedes cambiar a '/productos/hidratalash.png'
    // imageUrl:
    //   'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
    imageUrl: `/productos/hidratalash.png`,
    price: 'S/. 29.00',
    numericPrice: 29.0,
    category: 'Pestañas y Cejas',
  },
  {
    id: 3,
    title: 'Sérum Reparador Capilar',
    subtitle: 'Bio-activos botánicos de raíz a puntas',
    description:
      'Tratamiento natural de alta pureza que actúa directamente en la raíz del cabello para fortalecer, devolver brillo y equilibrar el cuero cabelludo.',
    // En tu proyecto Next.js puedes cambiar a '/productos/bioserum-capilar.png'
    // imageUrl:
    //   'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
    imageUrl: `/productos/bioserum-capilar.png`,
    price: 'S/. 52.00',
    numericPrice: 52.0,
    category: 'Cabello',
  },
];

export default function ProductSection() {
   const { addToCart } = useCart();
  // En tu proyecto Next.js real usa: const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null && prev < PRODUCT_DATA.length - 1 ? prev + 1 : 0
    );
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null && prev > 0 ? prev - 1 : PRODUCT_DATA.length - 1
    );
  }, []);

  const handleAddToCart = (product: Product) => {
    const cartProduct = {
      id: product.id,
      name: product.title,
      price: product.numericPrice,
      category: product.category,
      rating: 5,
      reviews: 0,
      description: product.description,
      details: product.description,
      image: product.imageUrl,
    };

    // Llamada a tu CartContext en Next.js:
    addToCart(cartProduct);
    //void cartProduct;

    // Feedback visual sutil en el botón
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((current) => (current === product.id ? null : current));
    }, 1600);
  };

  // Manejo de teclado y bloqueo de scroll para el Lightbox
  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <section
      id="productos"
      className="relative bg-[#F5F4EF] py-24 md:py-32 px-6 md:px-12 text-[#1C2B1E] selection:bg-[#37533B] selection:text-white border-t border-[#1C2B1E]/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Encabezado Editorial */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-[#1C2B1E]/15 pb-8 gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#37533B]">
              Colección Botánica
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#162218] leading-[1.12]">
              Fórmulas puras creadas para cada{' '}
              <span
                className="italic font-normal text-[#37533B]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                ritual diario.
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#243527]/75 max-w-xs leading-relaxed">
            Lotes pequeños formulados sin aditivos sintéticos. Haz clic en cada
            frasco para apreciar su textura.
          </p>
        </div>

        {/* Grid de Productos Editorial */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {PRODUCT_DATA.map((product, index) => {
            const isAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  {/* Contenedor de Imagen Limpio */}
                  <div
                    onClick={() => setSelectedIndex(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedIndex(index);
                      }
                    }}
                    aria-label={`Ampliar imagen de ${product.title}`}
                    className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EAE8DF] cursor-zoom-in mb-6"
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />

                    {/* Etiqueta Superior Discreta */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-block rounded-full bg-[#F7F6F1]/90 backdrop-blur-md px-3.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[#1C2B1E]">
                        {product.category}
                      </span>
                    </div>

                    {/* Botón Sutil de Ampliar */}
                    <div className="absolute bottom-4 right-4 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C2B1E]/85 text-[#F7F6F1] backdrop-blur-md">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Información Editorial del Producto */}
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-[#162218]">
                      {product.title}
                    </h3>
                    <span className="text-base font-medium text-[#1C2B1E] shrink-0">
                      {product.price}
                    </span>
                  </div>

                  <p
                    className="mt-1 text-sm italic text-[#37533B]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {product.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#243527]/80 line-clamp-3">
                    {product.description}
                  </p>
                </div>

                {/* Acción Inferior */}
                <div className="mt-6 pt-5 border-t border-[#1C2B1E]/12">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-6 text-sm font-medium transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'bg-[#37533B] text-white'
                        : 'bg-[#1C2B1E] text-[#F7F6F1] hover:bg-[#324B35]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2]" />
                        <span>Agregado a tu bolsa</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 stroke-[1.8]" />
                        <span>Añadir al carrito</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          LIGHTBOX MINIMALISTA
      ===================================================================== */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PRODUCT_DATA[selectedIndex].title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#121C14]/90 backdrop-blur-md p-4 sm:p-8"
        >
          {/* Botón Cerrar */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Cerrar vista ampliada"
            className="absolute top-6 right-6 p-2 text-[#F7F6F1]/75 hover:text-white transition-colors z-30 cursor-pointer"
          >
            <X className="h-7 w-7 stroke-[1.5]" />
          </button>

          {/* Navegación Anterior */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Producto anterior"
            className="absolute left-4 sm:left-8 p-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-[#F7F6F1] transition-colors z-30 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6 stroke-[1.5]" />
          </button>

          {/* Contenedor Central */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full flex flex-col items-center text-center"
          >
            <div className="overflow-hidden rounded-2xl bg-[#1C2B1E] shadow-2xl max-h-[68vh] w-auto">
              <img
                src={PRODUCT_DATA[selectedIndex].imageUrl}
                alt={PRODUCT_DATA[selectedIndex].title}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="mt-5 text-[#F7F6F1]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8DFC6]">
                {PRODUCT_DATA[selectedIndex].category} ·{' '}
                {PRODUCT_DATA[selectedIndex].price}
              </span>
              <h4 className="mt-1 text-xl font-medium">
                {PRODUCT_DATA[selectedIndex].title}
              </h4>
            </div>
          </div>

          {/* Navegación Siguiente */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Producto siguiente"
            className="absolute right-4 sm:right-8 p-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-[#F7F6F1] transition-colors z-30 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6 stroke-[1.5]" />
          </button>
        </div>
      )}
    </section>
  );
}
