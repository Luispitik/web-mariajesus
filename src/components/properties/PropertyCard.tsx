import Link from "next/link";
import Image from "next/image";
import { Property } from "@/lib/types";
import { formatPrice, getOperationLabel, getOperationBadgeColor } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/propiedades/${property.slug}`} className="group block">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 rounded text-xs font-medium ${getOperationBadgeColor(property.operation)}`}>
              {getOperationLabel(property.operation)}
            </span>
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gold/90 px-4 py-2 rounded">
              Ver detalles
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-gold font-display text-xl font-bold">
            {formatPrice(property.price)}
            {property.operation === "alquiler" && <span className="text-sm font-normal text-dark-text/50">/mes</span>}
          </p>
          <h3 className="font-display text-lg text-dark-text mt-1 line-clamp-1">{property.title}</h3>
          <p className="text-dark-text/60 text-sm mt-1">
            📍 {property.location.municipality}, {property.location.island}
          </p>

          {/* Features */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 text-dark-text/60 text-sm">
            {property.features.bedrooms !== undefined && (
              <span>{property.features.bedrooms} hab.</span>
            )}
            {property.features.bathrooms !== undefined && (
              <span>{property.features.bathrooms} baños</span>
            )}
            <span>{property.features.area} m²</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
