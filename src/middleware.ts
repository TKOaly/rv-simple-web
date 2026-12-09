import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isJwtValid } from './token'

export function middleware(request: NextRequest) {
  const hasValidToken = isJwtValid(request.cookies.get("accessToken")?.value);
  if (request.nextUrl.pathname === "/login") {
    return NextResponse.next()
  }
  if (!hasValidToken) {
    return NextResponse.redirect(new URL("/login" + (request.nextUrl.pathname !== "/" ? "?redir=" + request.nextUrl.pathname : ""), request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}