"use client";

import { CONTACT } from "@/lib/types";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import ConsentMap from "@/components/ui/ConsentMap";

export default function OfficesMap() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl text-dark-text mb-4">
            Nuestras <span className="text-gold">oficinas</span>
          </h2>
          <p className="text-dark-text/60 max-w-xl mx-auto">
            Dos sedes estratégicas para ofrecerte la mejor cobertura en Tenerife.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CONTACT.offices.map((office) => (
            <div
              key={office.name}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Map embed */}
              <div className="h-48 bg-gray-200 relative">
                <ConsentMap lat={office.lat} lng={office.lng} title={office.name} className="w-full h-full" />
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl text-dark-text mb-2">{office.name}</h3>
                <p className="text-dark-text/60 text-sm mb-1">{office.address}</p>
                <p className="text-dark-text/60 text-sm mb-4">
                  {office.postalCode} {office.city}
                </p>
                <div className="flex gap-3">
                  <a
                    href={`tel:+34${CONTACT.phone1.replace(/\s/g, "")}`}
                    className="text-gold hover:text-gold-dark text-sm font-medium transition-colors"
                  >
                    📞 Llamar
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${office.lat},${office.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-gold-dark text-sm font-medium transition-colors"
                  >
                    📍 Cómo llegar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
