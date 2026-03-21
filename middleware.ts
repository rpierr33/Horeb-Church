// middleware.ts
// Lightweight middleware that checks for the NextAuth session token
// without importing the full auth bundle (which exceeds Vercel Edge 1MB limit)
import { NextResponse, type NextRequest } from 'next/server'

export function middleware(req: NextRequest): NextResponse {
  const { pathname } = req.nextUrl
  const isLoginPage = pathname === '/admin/login'

  // Check for NextAuth session token (JWT strategy)
  const token =
    req.cookies.get('__Secure-authjs.session-token')?.value ??
    req.cookies.get('authjs.session-token')?.value ??
    req.cookies.get('__Secure-next-auth.session-token')?.value ??
    req.cookies.get('next-auth.session-token')?.value

  const isAuthenticated = !!token

  // Redirect unauthenticated users to login
  if (!isLoginPage && !isAuthenticated) {
    const loginUrl = new URL('/admin/login', req.nextUrl.origin)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect authenticated users away from login page
  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin', req.nextUrl.origin))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
