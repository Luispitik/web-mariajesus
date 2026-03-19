import { Property } from "./types";

/**
 * Build a features object from a flat form body.
 * Handles type coercion and optional fields.
 */
export function buildFeatures(body: Record<string, unknown>): Property["features"] {
  return {
    bedrooms: body.bedrooms ? Number(body.bedrooms) : undefined,
    bathrooms: body.bathrooms ? Number(body.bathrooms) : undefined,
    area: Number(body.area) || 0,
    plotArea: body.plotArea ? Number(body.plotArea) : undefined,
    floor: (body.floor as string) || undefined,
    staircase: (body.staircase as string) || undefined,
    door: (body.door as string) || undefined,
    totalFloors: body.totalFloors ? Number(body.totalFloors) : undefined,
    orientation: (body.orientation as string) || undefined,
    yearBuilt: body.yearBuilt ? Number(body.yearBuilt) : undefined,
    condition: (body.condition as string) || undefined,
    energyCert: (body.energyCert as string) || undefined,
    furnished: (body.furnished as string) || undefined,
    communityFees: body.communityFees ? Number(body.communityFees) : undefined,
    exterior: body.exterior === true,
    garage: body.garage === true,
    garageSpaces: body.garageSpaces ? Number(body.garageSpaces) : undefined,
    terrace: body.terrace === true,
    balcony: body.balcony === true,
    pool: body.pool === true,
    elevator: body.elevator === true,
    airConditioning: body.airConditioning === true,
    heating: body.heating === true,
    storageRoom: body.storageRoom === true,
    garden: body.garden === true,
    builtInWardrobes: body.builtInWardrobes === true,
  };
}
