import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Set pathname header so layout can detect admin routes
  response.headers.set("x-pathname", pathname);

  // Protect admin API routes
  if (
    pathname.startsWith("/api/properties") &&
    request.method !== "GET"
  ) {
    const session = request.cookies.get("mj-admin-session");
    if (session?.value !== "authenticated") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
  }

  if (pathname.startsWith("/api/upload")) {
    const session = request.cookies.get("mj-admin-session");
    if (session?.value !== "authenticated") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
