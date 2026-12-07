"use client";

import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Menu,
  X
} from "lucide-react";
import Link from 'next/link';
import { IconoClaureasimple } from "@/components/icons/logo-claurea";
import { useCart } from "@/context/CartContext";

/**
 * Tipos e Interfaces para la estructura de Claurea
 */
interface NavItem {
  label: string;
  href: string;
}

interface ProductHighlight {
  id: string;
  name: string;
  benefit: string;
  category: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Productos", href: "/page/productos" },
  // { label: "Fórmulas", href: "#formulas" },
  { label: "Acerca de Claurea", href: "/page/acerca-de" },
  // { label: "Contacto", href: "#contacto" },
];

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

const CartIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.8}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

/**
 * Componente: MobileMenu (Despliega de Izquierda a Derecha adaptado a la paleta Claurea)
 */
const MobileMenu = ({
  isOpen,
  onClose,
  items,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
}) => {
  // Bloquear scroll del body cuando el menú lateral está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-[100] md:hidden transition-visibility duration-300 ${isOpen ? "visible" : "invisible pointer-events-none"
        }`}
      aria-hidden={!isOpen}
    >
      {/* Overlay oscuro */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#121C14]/55 backdrop-blur-xs transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"
          }`}
      />

      {/* Cajón lateral izquierdo */}
      <aside
        className={`fixed inset-y-0 left-0 w-[80%] max-w-sm bg-[#1C2B1E] z-[110] shadow-2xl p-6 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex justify-between items-center mb-12">
          <div onClick={onClose}>
            <IconoClaureasimple
              className={`transition-all duration-700 h-28 w-auto text-[#F7F6F1]/90
                      }`}
              style={{ fill: "currentColor", stroke: "none" }} // ← IMPORTANTE
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="text-[#F7F6F1]/85 hover:text-white p-2 -mr-2 transition-colors cursor-pointer"
          >
            <X className="w-7 h-7 stroke-[1.5]" />
          </button>
        </div>

        <nav className="flex flex-col space-y-7">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              onClick={onClose}
              className="text-xl font-light tracking-[0.18em] text-[#F7F6F1]/90 hover:text-white transition-colors"
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/15 pt-6">
          <p className="text-[#C8DFC6]/70 text-xs tracking-wide">
            © {new Date().getFullYear()} Claurea. Hecho con amor.
          </p>
        </div>
      </aside>
    </div>
  );
};

export default function ClaureaHeroSection() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  //   const [cartCount, setCartCount] = useState<number>(2);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const { toggleCart, getItemCount } = useCart();
  const cartItemCount = getItemCount();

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
    <div className="bg-[#F5F4EF] text-[#1C2B1E] selection:bg-[#4A6B4E] selection:text-white">
      {/* =====================================================================
          1. BARRA SUPERIOR (ARRIBA DEL TODO, FULL-WIDTH)
          - Izquierda: Logotipo Claurea
          - Centro: Enlaces (Productos, Fórmulas, Acerca de Claurea, Contacto)
          - Derecha: Ícono de carrito de compras minimalista
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${isScrolled
          ? "bg-[#F7F6F1]/90 backdrop-blur-md border-b border-[#1C2B1E]/10 shadow-[0_2px_20px_rgb(28,43,30,0.04)]"
          : "bg-transparent border-b border-[#1C2B1E]/5"
          }`}
      >
        <nav
          aria-label="Navegación Principal"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12"
        >
          {/* Izquierda: Logo */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú"
              className="p-2 -ml-2 text-[#1C2B1E] hover:opacity-70 transition-opacity md:hidden cursor-pointer"
            >
              <Menu className="h-6 w-6 stroke-[1.6]" />
            </button>

            <div className="hidden md:block cursor-pointer">
              <Link href="/"
                className="">
                <IconoClaureasimple
                  className={`transition-all duration-700 h-33 w-auto text-[#1C2B1E]
                      }`}
                  style={{ fill: "currentColor", stroke: "none" }} // ← IMPORTANTE
                />
              </Link>
            </div>
          </div>
          {/* Centro: Logo centrado en móvil / Enlaces en escritorio */}
          <div className="md:hidden absolute left-1/2 -translate-x-1/2 cursor-pointer">
            <Link href="/"
              className="">
              <IconoClaureasimple
                className={`transition-all duration-700 h-28 w-auto text-[#1C2B1E]
                      }`}
                style={{ fill: "currentColor", stroke: "none" }} // ← IMPORTANTE
              />
            </Link>
          </div>

          {/* Centro: Enlaces de navegación */}
          <div className="hidden md:flex items-center justify-center gap-9">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative text-sm font-medium tracking-wide text-[#1C2B1E]/85 hover:text-[#1C2B1E] transition-colors py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#37533B] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Derecha: Únicamente ícono de carrito de compras (+ botón menú en móvil) */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleCart}
              aria-label="Carrito de compras"
              className="relative inline-flex items-center justify-center p-2 text-[#1C2B1E] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.6]" />
              {cartItemCount > 0 && (
                <span className="absolute top-0.5 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-[#2E4631] text-[10px] font-medium text-white">
                  {cartItemCount}
                </span>
              )}
              {/* <CartIcon className="w-7 h-7 text-[#2E4631] group-hover:scale-110 transition-transform" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-0.5 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-[#496F3E]">
                    {cartItemCount}
                  </span>
                )} */}
            </button>

            {/* <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menú"
              className="p-2 text-[#1C2B1E] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button> */}
          </div>
        </nav>

        {/* Menú desplegable en dispositivos móviles
        {mobileMenuOpen && (
          <div className="border-b border-[#1C2B1E]/10 bg-[#F7F6F1]/98 backdrop-blur-xl px-6 py-6 md:hidden">
            <div className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-[#1C2B1E]/5 pb-3 text-base font-medium text-[#1C2B1E]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )} */}
      </header>

      {/* Menú Lateral Móvil (Izquierda a Derecha) */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        items={NAV_ITEMS}
      />
    </div>
  );
}
