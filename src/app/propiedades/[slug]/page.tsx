import { Metadata } from "next";
import Link from "next/link";
import allProperties from "@/data/properties.json";
import { Property } from "@/lib/types";
import {
  formatPrice,
  getOperationLabel,
  getOperationBadgeColor,
  getTypeLabel,
} from "@/lib/utils";
import PropertyGallery from "@/components/properties/PropertyGallery";
import PropertyContactForm from "@/components/properties/PropertyContactForm";
import PropertyCard from "@/components/properties/PropertyCard";
import ConsentMap from "@/components/ui/ConsentMap";

const properties = allProperties as Property[];

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const property = properties.find((p) => p.slug === params.slug);

  if (!property) {
    return { title: "Propiedad no encontrada | M.J. Gestión Inmobiliaria" };
  }

  return {
    title: `${property.title} | M.J. Gestión Inmobiliaria`,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 160),
      images: property.images[0] ? [property.images[0]] : [],
    },
  };
}

export default function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = properties.find((p) => p.slug === params.slug);

  if (!property) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-dark-text mb-4">
            Propiedad no encontrada
          </h1>
          <Link
            href="/propiedades"
            className="text-gold hover:underline font-body"
          >
            Volver a propiedades
          </Link>
        </div>
      </div>
    );
  }

  const similarProperties = properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.location.municipality === property.location.municipality ||
          p.type === property.type)
    )
    .slice(0, 3);

  const f = property.features;

  // Main features (numbers and key data)
  const mainFeatures = [
    f.bedrooms !== undefined && { label: "Habitaciones", value: f.bedrooms },
    f.bathrooms !== undefined && { label: "Baños", value: f.bathrooms },
    { label: "Superficie", value: `${f.area} m²` },
    f.plotArea && { label: "Parcela", value: `${f.plotArea} m²` },
    f.floor && { label: "Planta", value: f.floor },
    f.staircase && { label: "Escalera", value: f.staircase },
    f.door && { label: "Puerta", value: f.door },
    f.totalFloors && { label: "Plantas edificio", value: f.totalFloors },
    f.orientation && { label: "Orientación", value: f.orientation },
    f.yearBuilt && { label: "Año construcción", value: f.yearBuilt },
    f.condition && { label: "Estado", value: f.condition },
    f.energyCert && { label: "Certificado energético", value: f.energyCert },
    f.furnished && { label: "Amueblado", value: f.furnished },
    f.communityFees && { label: "Gastos comunidad", value: `${f.communityFees} €/mes` },
  ].filter(Boolean) as { label: string; value: string | number }[];

  // Boolean extras
  const extras = [
    f.exterior && "Exterior",
    f.garage && (f.garageSpaces && f.garageSpaces > 1 ? `Garaje (${f.garageSpaces} plazas)` : "Garaje"),
    f.terrace && "Terraza",
    f.balcony && "Balcón",
    f.pool && "Piscina",
    f.elevator && "Ascensor",
    f.airConditioning && "Aire acondicionado",
    f.heating && "Calefacción",
    f.storageRoom && "Trastero",
    f.garden && "Jardín",
    f.builtInWardrobes && "Armarios empotrados",
  ].filter(Boolean) as string[];

  return (
    <div className="bg-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-dark-deep pt-24 pb-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm font-body text-cream-dark/60">
            <Link href="/" className="hover:text-gold transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link
              href="/propiedades"
              className="hover:text-gold transition-colors"
            >
              Propiedades
            </Link>
            <span>/</span>
            <span className="text-cream">{property.title}</span>
          </nav>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left column - Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Gallery */}
              <PropertyGallery
                images={property.images}
                title={property.title}
              />

              {/* Title and price */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span
                    className={`px-3 py-1 rounded text-xs font-medium ${getOperationBadgeColor(property.operation)}`}
                  >
                    {getOperationLabel(property.operation)}
                  </span>
                  <span className="px-3 py-1 rounded text-xs font-medium bg-gray-100 text-dark-text/70">
                    {getTypeLabel(property.type)}
                  </span>
                </div>

                <h1 className="font-display text-3xl md:text-4xl text-dark-text mb-2">
                  {property.title}
                </h1>

                <p className="text-dark-text/60 font-body mb-3">
                  {property.location.address &&
                    `${property.location.address}, `}
                  {property.location.municipality},{" "}
                  {property.location.island}
                </p>

                <p className="font-display text-3xl text-gold font-bold">
                  {formatPrice(property.price)}
                  {property.operation === "alquiler" && (
                    <span className="text-lg font-normal text-dark-text/50">
                      /mes
                    </span>
                  )}
                </p>
              </div>

              {/* Features grid */}
              <div>
                <h2 className="font-display text-xl text-dark-text mb-4">
                  Características
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {mainFeatures.map((item) => (
                    <div
                      key={item.label}
                      className="bg-white rounded-lg p-4 text-center border border-gray-100"
                    >
                      <p className="text-dark-text/50 text-xs font-body uppercase tracking-wide mb-1">
                        {item.label}
                      </p>
                      <p className="font-display text-lg text-dark-text font-semibold">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Extras */}
                {extras.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {extras.map((extra) => (
                      <span
                        key={extra}
                        className="bg-gold/10 text-gold border border-gold/20 px-3 py-1.5 rounded-full text-xs font-medium"
                      >
                        {extra}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="font-display text-xl text-dark-text mb-4">
                  Descripción
                </h2>
                <p className="font-body text-dark-text/70 leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {/* Map */}
              {property.location.lat && property.location.lng && (
                <div>
                  <h2 className="font-display text-xl text-dark-text mb-4">
                    Ubicación
                  </h2>
                  <div className="rounded-xl overflow-hidden border border-gray-100 h-[350px]">
                    <ConsentMap lat={property.location.lat} lng={property.location.lng} title={`Mapa de ${property.title}`} className="w-full h-full" />
                  </div>
                </div>
              )}
            </div>

            {/* Right column - Sidebar */}
            <div className="space-y-6">
              {/* Contact form card */}
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 sticky top-24">
                <PropertyContactForm
                  propertyRef={property.id}
                  propertyTitle={property.title}
                />
              </div>
            </div>
          </div>

          {/* Similar properties */}
          {similarProperties.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl text-dark-text mb-6">
                Propiedades similares
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
