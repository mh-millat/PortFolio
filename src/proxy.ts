import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

async function verifySignedCookie(value: string | undefined) {
  if (!value) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  try {
    const secret = process.env.AUTH_SECRET || "development-only-change-this-secret";
    const expectedText = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
    if (signature.length !== expectedText.length) return false;
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedText));
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/sitemap.xml" || pathname === "/robots.txt") return NextResponse.next();
  if (!pathname.startsWith("/admin") || pathname === "/admin/login") return NextResponse.next();
  const authenticated = await verifySignedCookie(request.cookies.get("portfolio_admin_session")?.value);
  if (!authenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!sitemap\\.xml$|robots\\.txt$).*)"],
};
