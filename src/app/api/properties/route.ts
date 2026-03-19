import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  readProperties,
  createProperty,
  generatePropertyId,
  generateSlug,
} from "@/lib/properties-db";
import { Property } from "@/lib/types";
import { buildFeatures } from "@/lib/property-helpers";

export async function GET() {
  const properties = readProperties();
  return NextResponse.json(properties);
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const id = generatePropertyId();
  const slug = generateSlug(body.title);

  const property: Property = {
    id,
    slug,
    title: body.title,
    operation: body.operation,
    type: body.type,
    price: Number(body.price) || 0,
    currency: "EUR",
    location: {
      municipality: body.municipality || "",
      island: body.island || "Tenerife",
      address: body.address || "",
      lat: body.lat ? Number(body.lat) : undefined,
      lng: body.lng ? Number(body.lng) : undefined,
    },
    features: buildFeatures(body),
    description: body.description || "",
    images: body.images || [],
    featured: body.featured === true,
    createdAt: new Date().toISOString().split("T")[0],
  };

  createProperty(property);
  return NextResponse.json(property, { status: 201 });
}
