import { Metadata } from "next";
import Image from "next/image";
import ConsentMap from "@/components/ui/ConsentMap";

export const metadata: Metadata = {
  title: "Sobre Nosotros | M.J. Gestión Inmobiliaria y Financiera",
  description:
    "Más de 30 años de experiencia en el mercado inmobiliario canario. Conoce a María Jesús Lorenzo Cruz y el equipo de M.J. Gestión Inmobiliaria.",
  openGraph: {
    title: "Sobre Nosotros | M.J. Gestión Inmobiliaria y Financiera",
    description:
      "Más de 30 años de experiencia en el mercado inmobiliario canario. Conoce a María Jesús Lorenzo Cruz y el equipo de M.J. Gestión Inmobiliaria.",
  },
};

const values = [
  {
    icon: "🤝",
    title: "Confianza",
    description:
      "Transparencia absoluta en cada operación. Nuestros clientes son nuestra mejor carta de presentación.",
  },
  {
    icon: "⭐",
    title: "Exclusividad",
    description:
      "Atención dedicada y personalizada para cada cliente, adaptándonos a sus necesidades específicas.",
  },
  {
    icon: "🏛️",
    title: "Gestión Integral",
    description:
      "Desde la búsqueda del inmueble hasta la firma en notaría, nos encargamos de todo el proceso.",
  },
  {
    icon: "💬",
    title: "Trato Personalizado",
    description:
      "Cada cliente es único. Escuchamos, entendemos y ofrecemos soluciones a medida.",
  },
];

const islands = [
  { name: "Tenerife", description: "Sede principal con oficinas en Güímar y Santa Cruz" },
  { name: "El Hierro", description: "Cobertura en toda la isla" },
  { name: "La Palma", description: "Cobertura en toda la isla" },
  { name: "La Gomera", description: "Cobertura en toda la isla" },
];

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="h-64 bg-dark-deep flex items-center justify-center">
        <div className="container-custom text-center">
          <h1 className="font-display text-4xl md:text-5xl text-cream mb-4">
            Sobre Nosotros
          </h1>
          <p className="font-body text-cream-dark max-w-2xl mx-auto">
            Más de 30 años al servicio del mercado inmobiliario canario
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <h2 className="font-display text-3xl text-dark-text mb-6">
                M.J. Gestión Inmobiliaria y Financiera
              </h2>
              <div className="font-body text-dark-text/80 space-y-4 leading-relaxed">
                <p>
                  Con más de 30 años de experiencia en el mercado inmobiliario
                  canario, M.J. Gestión Inmobiliaria y Financiera se ha
                  consolidado como referente en Tenerife y las islas
                  occidentales. Nuestra filosofía se basa en el trato
                  personalizado, la transparencia absoluta y una gestión integral
                  que abarca desde la búsqueda del inmueble ideal hasta la
                  tramitación hipotecaria, asesoría legal y fiscal.
                </p>
                <p>
                  Somos una agencia familiar dirigida por María Jesús Lorenzo
                  Cruz, gestora inmobiliaria con acreditación profesional
                  (Experto Inmobiliario Nº 2889), junto a su hija. Operamos en
                  todo tipo de segmentos: compraventa residencial y comercial,
                  alquileres, obra nueva, traspasos, embargos, fincas y gestión
                  de patrimonio inmobiliario.
                </p>
                <p>
                  Nuestras oficinas en Güímar y Santa Cruz de Tenerife nos
                  permiten ofrecer cobertura completa en Tenerife, con presencia
                  también en El Hierro, La Palma y La Gomera.
                </p>
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-lg overflow-hidden shadow-xl border-4 border-gold/20">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=800&fit=crop"
                  alt="María Jesús Lorenzo Cruz - Gestora Inmobiliaria"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Badge */}
      <section className="py-12 bg-dark-deep">
        <div className="container-custom text-center">
          <div className="inline-flex flex-col items-center bg-dark-deep border-2 border-gold rounded-lg px-10 py-8">
            <span className="text-gold text-5xl mb-3">🏅</span>
            <h3 className="font-display text-xl text-cream mb-1">
              Acreditación Profesional
            </h3>
            <p className="font-body text-gold text-lg font-semibold">
              Experto Inmobiliario Nº 2889
            </p>
            <p className="font-body text-cream-dark text-sm mt-2">
              María Jesús Lorenzo Cruz
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <h2 className="font-display text-3xl text-dark-text text-center mb-12">
            Nuestros Valores
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-gold/20"
              >
                <span className="text-4xl mb-4 block" aria-hidden="true">
                  {value.icon}
                </span>
                <h3 className="font-display text-lg text-dark-text mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-dark-text/70 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="section-padding bg-dark-deep">
        <div className="container-custom">
          <h2 className="font-display text-3xl text-cream text-center mb-4">
            Nuestra Cobertura
          </h2>
          <p className="font-body text-cream-dark text-center mb-12 max-w-2xl mx-auto">
            Presencia activa en las islas occidentales del archipiélago canario
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {islands.map((island) => (
              <div
                key={island.name}
                className="bg-white/5 border border-gold/20 rounded-lg p-6 text-center hover:bg-white/10 transition-colors duration-300"
              >
                <span className="text-3xl mb-3 block" aria-hidden="true">
                  🏝️
                </span>
                <h3 className="font-display text-lg text-cream mb-2">
                  {island.name}
                </h3>
                <p className="font-body text-cream-dark text-sm">
                  {island.description}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Map */}
          <div className="mt-12 rounded-lg overflow-hidden shadow-xl border border-gold/20 h-[400px]">
            <ConsentMap lat={28.2916} lng={-16.8435} title="Mapa de cobertura - Islas Canarias occidentales" className="w-full h-full" />
          </div>
        </div>
      </section>
    </>
  );
}
