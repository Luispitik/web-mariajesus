import fs from "fs";
import path from "path";
import { Property } from "./types";

const DATA_PATH = path.join(process.cwd(), "src/data/properties.json");

export function readProperties(): Property[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw) as Property[];
}

export function writeProperties(properties: Property[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(properties, null, 2), "utf-8");
}

export function getPropertyById(id: string): Property | undefined {
  return readProperties().find((p) => p.id === id);
}

export function createProperty(property: Property): Property {
  const properties = readProperties();
  properties.push(property);
  writeProperties(properties);
  return property;
}

export function updateProperty(
  id: string,
  updates: Partial<Property>
): Property | null {
  const properties = readProperties();
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) return null;
  properties[index] = { ...properties[index], ...updates };
  writeProperties(properties);
  return properties[index];
}

export function deleteProperty(id: string): boolean {
  const properties = readProperties();
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) return false;
  properties.splice(index, 1);
  writeProperties(properties);
  return true;
}

export function generatePropertyId(): string {
  const properties = readProperties();
  const maxNum = properties.reduce((max, p) => {
    const match = p.id.match(/^prop-(\d+)$/);
    return match ? Math.max(max, parseInt(match[1])) : max;
  }, 0);
  return `prop-${String(maxNum + 1).padStart(3, "0")}`;
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
