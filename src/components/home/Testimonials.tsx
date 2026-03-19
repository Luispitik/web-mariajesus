"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { useScrollAnimation } from "@/lib/useScrollAnimation";

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="section-padding bg-dark-deep">
      <div className="container-custom">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl text-cream mb-4">
            Lo que dicen <span className="text-gold">nuestros clientes</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto text-center relative">
          <div className="mb-6">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <span key={i} className="text-gold text-xl">★</span>
              ))}
            </div>
            <blockquote className="text-cream-dark/90 text-lg md:text-xl leading-relaxed italic font-body">
              &ldquo;{testimonials[current].text}&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="text-cream font-display text-lg">{testimonials[current].name}</p>
              {testimonials[current].location && (
                <p className="text-gold/70 text-sm">{testimonials[current].location}</p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-white transition-colors flex items-center justify-center"
              aria-label="Anterior testimonio"
            >
              ←
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === current ? "bg-gold" : "bg-gold/30"
                  }`}
                  aria-label={`Testimonio ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-white transition-colors flex items-center justify-center"
              aria-label="Siguiente testimonio"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
