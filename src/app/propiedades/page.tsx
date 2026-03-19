import { Metadata } from "next";
import { Suspense } from "react";
import PropertiesContent from "@/components/properties/PropertiesContent";

export const metadata: Metadata = {
  title: "Propiedades",
  description:
    "Explora nuestra selección de pisos, casas, locales y terrenos en venta y alquiler en Tenerife, El Hierro, La Palma y La Gomera.",
};

export default function PropiedadesPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero banner */}
      <section className="bg-dark-deep py-16">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Nuestras Propiedades
          </h1>
          <p className="font-body text-cream-dark/70 max-w-2xl mx-auto">
            Encuentra tu hogar ideal entre nuestra selección de pisos, casas, locales y terrenos en Canarias.
          </p>
        </div>
      </section>

      {/* Filters and Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <Suspense fallback={<div className="text-center py-8 text-dark-text/50">Cargando...</div>}>
            <PropertiesContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
