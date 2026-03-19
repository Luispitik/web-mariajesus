"use client";

import Link from "next/link";
import Counter from "@/components/ui/Counter";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function AboutPreview() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl text-dark-text mb-6">
            Tres décadas <span className="text-gold">de confianza</span>
          </h2>
          <p className="text-dark-text/70 leading-relaxed">
            Con más de 30 años de experiencia en el mercado inmobiliario canario, ofrecemos un
            servicio integral y personalizado. Desde la búsqueda de tu hogar ideal hasta la gestión
            hipotecaria, legal y fiscal, te acompañamos en cada paso.
          </p>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Counter end={30} suffix="+" label="Años de experiencia" />
          <Counter end={1000} suffix="+" label="Operaciones cerradas" />
          <Counter end={2} label="Oficinas en Tenerife" />
        </div>

        <div className="text-center">
          <Link
            href="/sobre-nosotros"
            className="inline-block border-2 border-gold text-gold hover:bg-gold hover:text-white px-8 py-3 rounded transition-colors font-medium text-sm"
          >
            Conócenos
          </Link>
        </div>
      </div>
    </section>
  );
}
