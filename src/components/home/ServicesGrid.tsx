"use client";

import Link from "next/link";
import { services } from "@/data/services";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import ServiceIcon from "@/components/ui/ServiceIcon";

export default function ServicesGrid() {
  const { ref, isVisible } = useScrollAnimation();

  const displayServices = services.slice(0, 8);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl text-dark-text mb-4">
            Nuestros <span className="text-gold">servicios</span>
          </h2>
          <p className="text-dark-text/60 max-w-xl mx-auto">
            Gestión integral inmobiliaria y financiera para cubrir todas tus necesidades.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayServices.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-xl bg-cream hover:bg-gold/5 border border-transparent hover:border-gold/20 transition-all group"
            >
              <ServiceIcon id={service.id} className="w-10 h-10 mb-4" />
              <h3 className="font-display text-lg text-dark-text mb-2 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-dark-text/60 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/servicios"
            className="inline-block border-2 border-gold text-gold hover:bg-gold hover:text-white px-8 py-3 rounded transition-colors font-medium text-sm"
          >
            Ver todos los servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
