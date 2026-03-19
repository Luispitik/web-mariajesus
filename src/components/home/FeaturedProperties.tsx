"use client";

import Link from "next/link";
import PropertyCard from "@/components/properties/PropertyCard";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import propertiesData from "@/data/properties.json";
import { Property } from "@/lib/types";

const properties = propertiesData as Property[];
const featured = properties.filter((p) => p.featured).slice(0, 4);

export default function FeaturedProperties() {
  const { ref, isVisible } = useScrollAnimation();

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
            Propiedades <span className="text-gold">destacadas</span>
          </h2>
          <p className="text-dark-text/60 max-w-xl mx-auto">
            Una selección de nuestras mejores propiedades disponibles en Tenerife y las islas occidentales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/propiedades"
            className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded transition-colors font-medium text-sm"
          >
            Ver todas las propiedades
          </Link>
        </div>
      </div>
    </section>
  );
}
