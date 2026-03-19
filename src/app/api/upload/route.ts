import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const formData = await request.formData();
  const files = formData.getAll("files") as File[];
  const folder = formData.get("folder") as string;

  if (!files.length || !folder) {
    return NextResponse.json(
      { error: "Faltan archivos o carpeta de destino" },
      { status: 400 }
    );
  }

  const uploadDir = path.join(
    process.cwd(),
    "public/images/properties",
    folder
  );
  fs.mkdirSync(uploadDir, { recursive: true });

  const urls: string[] = [];

  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate sequential filename
    const existing = fs.readdirSync(uploadDir).filter((f) =>
      /\.(jpg|jpeg|png|webp)$/i.test(f)
    );
    const nextNum = String(existing.length + 1).padStart(2, "0");
    const ext = path.extname(file.name).toLowerCase() || ".jpg";
    const filename = `${nextNum}${ext}`;

    fs.writeFileSync(path.join(uploadDir, filename), buffer);
    urls.push(`/images/properties/${folder}/${filename}`);
  }

  return NextResponse.json({ urls });
}
