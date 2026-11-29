// proxy.ts

import { NextRequest, NextResponse } from "next/server";


export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
  ],
};


export function proxy(request: NextRequest) {
  const session = request.cookies.get("session");

  if (!session) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}