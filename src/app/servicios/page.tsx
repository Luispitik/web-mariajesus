import { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import ServiceIcon from "@/components/ui/ServiceIcon";

export const metadata: Metadata = {
  title: "Nuestros Servicios | M.J. Gestión Inmobiliaria y Financiera",
  description:
    "Servicios inmobiliarios integrales en Tenerife y Canarias: compraventa, alquiler, gestión hipotecaria, asesoría legal y fiscal, reformas y más.",
  openGraph: {
    title: "Nuestros Servicios | M.J. Gestión Inmobiliaria y Financiera",
    description:
      "Servicios inmobiliarios integrales en Tenerife y Canarias: compraventa, alquiler, gestión hipotecaria, asesoría legal y fiscal, reformas y más.",
  },
};

export default function ServiciosPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="h-64 bg-dark-deep flex items-center justify-center">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Nuestros Servicios
          </h1>
          <p className="font-body text-cream-dark max-w-2xl mx-auto">
            Soluciones inmobiliarias integrales con más de 30 años de
            experiencia en el mercado canario
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md p-8 flex flex-col hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-gold/20"
              >
                <ServiceIcon id={service.id} className="w-12 h-12 mb-4" />
                <h2 className="font-display text-xl text-dark-text mb-3">
                  {service.title}
                </h2>
                <p className="font-body text-dark-text/70 text-sm leading-relaxed flex-1 mb-6">
                  {service.longDescription}
                </p>
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center bg-gold hover:bg-gold-dark text-white font-body font-semibold text-sm px-6 py-3 rounded-md transition-colors duration-200"
                >
                  Solicitar información
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-deep">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl text-cream mb-4">
            ¿Necesitas asesoramiento personalizado?
          </h2>
          <p className="font-body text-cream-dark mb-8 max-w-xl mx-auto">
            Cuéntanos tu caso y te ofreceremos la solución que mejor se adapte a
            tus necesidades.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center bg-gold hover:bg-gold-dark text-white font-display text-lg px-8 py-4 rounded-md transition-colors duration-200"
          >
            Contactar ahora
          </Link>
        </div>
      </section>
    </>
  );
}
