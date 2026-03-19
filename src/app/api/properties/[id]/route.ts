import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  getPropertyById,
  updateProperty,
  deleteProperty,
  generateSlug,
} from "@/lib/properties-db";
import { buildFeatures } from "@/lib/property-helpers";
import fs from "fs";
import path from "path";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const property = getPropertyById(params.id);
  if (!property) {
    return NextResponse.json(
      { error: "Propiedad no encontrada" },
      { status: 404 }
    );
  }
  return NextResponse.json(property);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json();
  const updates: Record<string, unknown> = {};

  if (body.title) {
    updates.title = body.title;
    updates.slug = generateSlug(body.title);
  }
  if (body.operation) updates.operation = body.operation;
  if (body.type) updates.type = body.type;
  if (body.price !== undefined) updates.price = Number(body.price);
  if (body.description !== undefined) updates.description = body.description;
  if (body.images) updates.images = body.images;
  if (body.featured !== undefined) updates.featured = body.featured;

  updates.location = {
    municipality: body.municipality ?? "",
    island: body.island ?? "Tenerife",
    address: body.address ?? "",
    lat: body.lat ? Number(body.lat) : undefined,
    lng: body.lng ? Number(body.lng) : undefined,
  };

  updates.features = buildFeatures(body);

  const updated = updateProperty(params.id, updates);
  if (!updated) {
    return NextResponse.json(
      { error: "Propiedad no encontrada" },
      { status: 404 }
    );
  }
  return NextResponse.json(updated);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const property = getPropertyById(params.id);
  if (!property) {
    return NextResponse.json(
      { error: "Propiedad no encontrada" },
      { status: 404 }
    );
  }

  // Delete associated local images folder
  const slug = property.slug;
  const imagesDir = path.join(
    process.cwd(),
    "public/images/properties",
    slug
  );
  if (fs.existsSync(imagesDir)) {
    fs.rmSync(imagesDir, { recursive: true, force: true });
  }

  deleteProperty(params.id);
  return NextResponse.json({ ok: true });
}
