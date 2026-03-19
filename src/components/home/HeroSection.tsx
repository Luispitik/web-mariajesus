"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function HeroSection() {
  const router = useRouter();
  const [operation, setOperation] = useState("");
  const [type, setType] = useState("");
  const [zone, setZone] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (operation) params.set("operacion", operation);
    if (type) params.set("tipo", type);
    if (zone) params.set("zona", zone);
    router.push(`/propiedades?${params.toString()}`);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark-deep">
      {/* Video Background with Ken Burns effect */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
      >
        <source src="/images/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay — strong contrast for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-deep/80 via-dark-deep/70 to-dark-deep/90" />

      {/* Watermark Logo — large, diagonal, behind content */}
      <div className="absolute inset-0 flex items-center justify-center z-[5] pointer-events-none overflow-hidden">
        <Image
          src="/images/logo.svg"
          alt=""
          width={600}
          height={600}
          className="opacity-[0.04] rotate-[-15deg] scale-150 select-none"
          aria-hidden="true"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Slogan */}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cream leading-tight mb-4 animate-fade-up">
          Más que agentes, tus asesores
          <br />
          <span className="text-gold-gradient">de confianza</span>
        </h1>
        <p className="text-cream-dark/80 text-lg md:text-xl font-body mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Expertos en hogares · Más de 30 años en el mercado canario
        </p>

        {/* Search Bar */}
        <div
          className="bg-white/10 backdrop-blur-md rounded-xl p-4 md:p-6 border border-white/20 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/90 text-dark-text text-sm focus:ring-2 focus:ring-gold outline-none"
            >
              <option value="">Operación</option>
              <option value="venta">Comprar</option>
              <option value="alquiler">Alquilar</option>
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/90 text-dark-text text-sm focus:ring-2 focus:ring-gold outline-none"
            >
              <option value="">Tipo de inmueble</option>
              <option value="piso">Piso</option>
              <option value="casa">Casa / Chalet</option>
              <option value="local">Local comercial</option>
              <option value="terreno">Terreno / Solar</option>
              <option value="edificio">Edificio</option>
            </select>
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/90 text-dark-text text-sm focus:ring-2 focus:ring-gold outline-none"
            >
              <option value="">Zona</option>
              <option value="Santa Cruz de Tenerife">Santa Cruz</option>
              <option value="San Cristóbal de La Laguna">La Laguna</option>
              <option value="Güímar">Güímar</option>
              <option value="Adeje">Adeje</option>
              <option value="El Rosario">El Rosario</option>
              <option value="El Hierro">El Hierro</option>
              <option value="La Palma">La Palma</option>
              <option value="La Gomera">La Gomera</option>
            </select>
            <button
              onClick={handleSearch}
              className="w-full px-6 py-3 bg-gold hover:bg-gold-dark text-white rounded-lg font-medium transition-colors text-sm"
            >
              Buscar
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <svg className="w-6 h-6 text-cream/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
