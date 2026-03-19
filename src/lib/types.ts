export interface Property {
  id: string;
  title: string;
  slug: string;
  operation: "venta" | "alquiler" | "obra-nueva" | "traspaso";
  type: "piso" | "casa" | "local" | "terreno" | "edificio" | "solar";
  price: number;
  currency: "EUR";
  location: {
    municipality: string;
    island: string;
    address?: string;
    lat?: number;
    lng?: number;
  };
  features: {
    // Espacios
    bedrooms?: number;
    bathrooms?: number;
    area: number;
    plotArea?: number;
    // Ubicación en el edificio
    floor?: string;        // "Bajo", "1º", "2º", "Ático", etc.
    staircase?: string;    // Escalera
    door?: string;         // Puerta
    totalFloors?: number;  // Plantas del edificio
    exterior?: boolean;    // Exterior / Interior
    orientation?: string;  // "Norte", "Sur", "Este", "Oeste", "Norte-Sur", etc.
    // Estado y antigüedad
    yearBuilt?: number;
    condition?: string;    // "Nuevo", "Buen estado", "A reformar", "En construcción"
    energyCert?: string;   // "A", "B", "C", "D", "E", "F", "G", "En trámite", "Exento"
    // Amueblado
    furnished?: string;    // "Amueblado", "Semi-amueblado", "Sin amueblar"
    // Extras
    garage?: boolean;
    garageSpaces?: number;
    terrace?: boolean;
    balcony?: boolean;
    pool?: boolean;
    elevator?: boolean;
    airConditioning?: boolean;
    heating?: boolean;
    storageRoom?: boolean;
    garden?: boolean;
    builtInWardrobes?: boolean;
    // Gastos
    communityFees?: number;
  };
  description: string;
  images: string[];
  videoUrl?: string;
  virtualTourUrl?: string;
  floorPlanUrl?: string;
  featured: boolean;
  createdAt: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  location?: string;
}

export interface Office {
  name: string;
  address: string;
  postalCode: string;
  city: string;
  lat: number;
  lng: number;
}

export const CONTACT = {
  phone1: "629 79 22 22",
  phone2: "653 16 52 39",
  email: "mjinmobiliaria@hotmail.com",
  whatsapp: "34629792222",
  offices: [
    {
      name: "Oficina Güímar",
      address: "Av. del Obispo Pérez Cáceres, 15",
      postalCode: "38500",
      city: "Güímar, Tenerife",
      lat: 28.3125,
      lng: -16.3781,
    },
    {
      name: "Oficina Santa Cruz de Tenerife",
      address: "C. Fragata Danmark, 1, local 5",
      postalCode: "38005",
      city: "Santa Cruz de Tenerife",
      lat: 28.4682,
      lng: -16.2546,
    },
  ] as Office[],
};
