"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { CONTACT } from "@/lib/types";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-dark-deep/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/images/logo.svg"
              alt="M.J. Gestión Inmobiliaria y Financiera"
              width={48}
              height={48}
              className="object-contain"
              priority
            />
            <div className="hidden sm:block">
              <p className="text-cream font-display text-sm leading-tight">M.J. Gestión</p>
              <p className="text-gold text-xs">Inmobiliaria y Financiera</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-cream-dark/80 hover:text-gold transition-colors text-sm font-body tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:+34${CONTACT.phone1.replace(/\s/g, "")}`}
              className="text-cream-dark/70 hover:text-gold text-sm transition-colors"
            >
              📞 {CONTACT.phone1}
            </a>
            <Link
              href="/contacto"
              className="bg-gold hover:bg-gold-dark text-white px-5 py-2.5 rounded text-sm font-medium transition-colors"
            >
              Vende tu propiedad
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-cream p-2"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-6 border-t border-gold/20 mt-2 pt-4">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-cream-dark/80 hover:text-gold transition-colors text-base font-body"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-gold/20 flex flex-col gap-3">
                <a
                  href={`tel:+34${CONTACT.phone1.replace(/\s/g, "")}`}
                  className="text-cream-dark/70 hover:text-gold text-sm"
                >
                  📞 {CONTACT.phone1}
                </a>
                <Link
                  href="/contacto"
                  onClick={() => setMenuOpen(false)}
                  className="bg-gold hover:bg-gold-dark text-white px-5 py-2.5 rounded text-sm font-medium transition-colors text-center"
                >
                  Vende tu propiedad
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
