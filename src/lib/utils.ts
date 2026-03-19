export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getOperationLabel(operation: string): string {
  const labels: Record<string, string> = {
    venta: "Venta",
    alquiler: "Alquiler",
    "obra-nueva": "Obra Nueva",
    traspaso: "Traspaso",
  };
  return labels[operation] || operation;
}

export function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    piso: "Piso",
    casa: "Casa / Chalet",
    local: "Local Comercial",
    terreno: "Terreno",
    edificio: "Edificio",
    solar: "Solar",
  };
  return labels[type] || type;
}

export function getOperationBadgeColor(operation: string): string {
  const colors: Record<string, string> = {
    venta: "bg-gold text-white",
    alquiler: "bg-emerald-600 text-white",
    "obra-nueva": "bg-blue-600 text-white",
    traspaso: "bg-purple-600 text-white",
  };
  return colors[operation] || "bg-gray-600 text-white";
}
