import { cookies } from "next/headers";
import fs from "fs";
import path from "path";

const SESSION_COOKIE = "mj-admin-session";
const SESSION_TOKEN = "authenticated";
const AUTH_FILE = path.join(process.cwd(), "src/data/admin-auth.json");
const DEFAULT_PASSWORD = "mjadmin2026";

function readPassword(): string {
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const data = JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
      return data.password || DEFAULT_PASSWORD;
    }
  } catch {
    // Fall through to default
  }
  return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
}

export function verifyPassword(password: string): boolean {
  return password === readPassword();
}

export function changePassword(currentPassword: string, newPassword: string): { ok: boolean; error?: string } {
  if (!verifyPassword(currentPassword)) {
    return { ok: false, error: "La contraseña actual es incorrecta" };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: "La nueva contraseña debe tener al menos 6 caracteres" };
  }
  fs.writeFileSync(AUTH_FILE, JSON.stringify({ password: newPassword }, null, 2), "utf-8");
  return { ok: true };
}

export async function setSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, SESSION_TOKEN, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 hours
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  return session?.value === SESSION_TOKEN;
}
