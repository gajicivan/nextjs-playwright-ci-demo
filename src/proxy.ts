import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE } from "@/lib/auth";

// Protect /dashboard: redirect unauthenticated requests to /login.
// In Next.js 16 this file convention is called "proxy" (formerly "middleware").
export function proxy(request: NextRequest) {
  const isAuthed = Boolean(request.cookies.get(AUTH_COOKIE)?.value);

  if (!isAuthed) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
