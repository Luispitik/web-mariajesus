"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Property } from "@/lib/types";

const OPERATION_OPTIONS = [
  { value: "", label: "Todo" },
  { value: "venta", label: "Comprar" },
  { value: "alquiler", label: "Alquilar" },
];

const TYPE_OPTIONS = [
  { value: "", label: "Todos los tipos" },
  { value: "piso", label: "Piso" },
  { value: "casa", label: "Casa / Chalet" },
  { value: "local", label: "Local Comercial" },
  { value: "terreno", label: "Terreno / Solar" },
  { value: "edificio", label: "Edificio" },
];

const SORT_OPTIONS = [
  { value: "date", label: "Más recientes" },
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
  { value: "area", label: "Superficie" },
];

interface PropertyFiltersProps {
  properties: Property[];
  onFilter: (filtered: Property[]) => void;
}

export default function PropertyFilters({ properties, onFilter }: PropertyFiltersProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const municipalities = useMemo(() => {
    const set = new Set<string>();
    properties.forEach((p) => set.add(p.location.municipality));
    return Array.from(set).sort();
  }, [properties]);

  const islands = useMemo(() => {
    const set = new Set<string>();
    properties.forEach((p) => set.add(p.location.island));
    return Array.from(set).sort();
  }, [properties]);

  const zones = useMemo(() => {
    const groups: { label: string; options: string[] }[] = [];
    islands.forEach((island) => {
      const munis = municipalities.filter((m) =>
        properties.some((p) => p.location.island === island && p.location.municipality === m)
      );
      groups.push({ label: island, options: munis });
    });
    return groups;
  }, [islands, municipalities, properties]);

  const [operation, setOperation] = useState(searchParams.get("operacion") || "");
  const [type, setType] = useState(searchParams.get("tipo") || "");
  const [zone, setZone] = useState(searchParams.get("zona") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("precioMin") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("precioMax") || "");
  const [minBedrooms, setMinBedrooms] = useState(searchParams.get("habitaciones") || "");
  const [sort, setSort] = useState(searchParams.get("ordenar") || "date");

  const applyFilters = useCallback(() => {
    let filtered = [...properties];

    if (operation) {
      if (operation === "venta") {
        filtered = filtered.filter(
          (p) => p.operation === "venta" || p.operation === "obra-nueva" || p.operation === "traspaso"
        );
      } else {
        filtered = filtered.filter((p) => p.operation === operation);
      }
    }

    if (type) {
      if (type === "terreno") {
        filtered = filtered.filter((p) => p.type === "terreno" || p.type === "solar");
      } else {
        filtered = filtered.filter((p) => p.type === type);
      }
    }

    if (zone) {
      filtered = filtered.filter(
        (p) => p.location.municipality === zone || p.location.island === zone
      );
    }

    if (minPrice) {
      filtered = filtered.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter((p) => p.price <= Number(maxPrice));
    }

    if (minBedrooms) {
      filtered = filtered.filter(
        (p) => (p.features.bedrooms ?? 0) >= Number(minBedrooms)
      );
    }

    switch (sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "area":
        filtered.sort((a, b) => b.features.area - a.features.area);
        break;
      case "date":
      default:
        filtered.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return filtered;
  }, [properties, operation, type, zone, minPrice, maxPrice, minBedrooms, sort]);

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (operation) params.set("operacion", operation);
    if (type) params.set("tipo", type);
    if (zone) params.set("zona", zone);
    if (minPrice) params.set("precioMin", minPrice);
    if (maxPrice) params.set("precioMax", maxPrice);
    if (minBedrooms) params.set("habitaciones", minBedrooms);
    if (sort && sort !== "date") params.set("ordenar", sort);

    const qs = params.toString();
    const newUrl = qs ? `${pathname}?${qs}` : pathname;
    router.replace(newUrl, { scroll: false });
  }, [operation, type, zone, minPrice, maxPrice, minBedrooms, sort, pathname, router]);

  // Apply filters and notify parent
  useEffect(() => {
    const result = applyFilters();
    onFilter(result);
  }, [applyFilters, onFilter]);

  const selectClasses =
    "w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-dark-text font-body focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors";
  const inputClasses =
    "w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-dark-text font-body focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors";
  const labelClasses = "block text-xs font-medium text-dark-text/70 mb-1 font-body uppercase tracking-wide";

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100">
      <h2 className="font-display text-xl text-dark-text mb-5">Buscar propiedades</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Operation */}
        <div>
          <label className={labelClasses}>Operación</label>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            className={selectClasses}
          >
            {OPERATION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div>
          <label className={labelClasses}>Tipo</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={selectClasses}
          >
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Zone */}
        <div>
          <label className={labelClasses}>Zona</label>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className={selectClasses}
          >
            <option value="">Todas las zonas</option>
            {zones.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className={labelClasses}>Ordenar por</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={selectClasses}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Min Price */}
        <div>
          <label className={labelClasses}>Precio mínimo</label>
          <input
            type="number"
            placeholder="Min EUR"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className={inputClasses}
          />
        </div>

        {/* Max Price */}
        <div>
          <label className={labelClasses}>Precio máximo</label>
          <input
            type="number"
            placeholder="Max EUR"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={inputClasses}
          />
        </div>

        {/* Min Bedrooms */}
        <div>
          <label className={labelClasses}>Habitaciones min.</label>
          <select
            value={minBedrooms}
            onChange={(e) => setMinBedrooms(e.target.value)}
            className={selectClasses}
          >
            <option value="">Cualquiera</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        {/* Clear filters */}
        <div className="flex items-end">
          <button
            onClick={() => {
              setOperation("");
              setType("");
              setZone("");
              setMinPrice("");
              setMaxPrice("");
              setMinBedrooms("");
              setSort("date");
            }}
            className="w-full px-4 py-2.5 text-sm font-body font-medium text-gold border border-gold rounded-lg hover:bg-gold hover:text-white transition-colors"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
}
