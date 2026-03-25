import { unsealData } from "iron-session";
import { NextRequest, NextResponse } from "next/server";

import { sessionOptions, type SessionData } from "@/lib/session-options";

async function isAuthenticated(request: NextRequest) {
  const sealedSession = request.cookies.get(sessionOptions.cookieName)?.value;

  if (!sealedSession) {
    return false;
  }

  try {
    const session = await unsealData<SessionData>(sealedSession, {
      password: sessionOptions.password as string,
      ttl: sessionOptions.ttl
    });

    return Boolean(session?.isLoggedIn);
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const loggedIn = await isAuthenticated(request);

  if (pathname === "/" && !loggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/login" && loggedIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login"]
};
