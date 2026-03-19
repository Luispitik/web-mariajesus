"use client";

import { useCallback, useState } from "react";
import allProperties from "@/data/properties.json";
import { Property } from "@/lib/types";
import PropertyFilters from "@/components/properties/PropertyFilters";
import PropertyCard from "@/components/properties/PropertyCard";

const properties = allProperties as Property[];

export default function PropertiesContent() {
  const [filtered, setFiltered] = useState<Property[]>(properties);

  const handleFilter = useCallback((result: Property[]) => {
    setFiltered(result);
  }, []);

  return (
    <>
      <PropertyFilters properties={properties} onFilter={handleFilter} />

      <p className="text-dark-text/60 font-body text-sm mb-6">
        {filtered.length} {filtered.length === 1 ? "propiedad encontrada" : "propiedades encontradas"}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-display text-2xl text-dark-text/40 mb-2">
            No se encontraron propiedades
          </p>
          <p className="text-dark-text/50 font-body">
            Prueba a modificar los filtros de búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </>
  );
}
