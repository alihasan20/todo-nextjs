import { NextResponse } from 'next/server'

export function middleware(request) {
  const token = request.cookies.get('jwt')?.value
  const { pathname } = request.nextUrl

  const protectedRoutes = ['/dashboard']
  const authRoutes = ['/signin', '/signup']

  const isProtected = protectedRoutes.some((r) => pathname.startsWith(r))
  const isAuthRoute = authRoutes.some((r) => pathname.startsWith(r))

  // Not logged in → trying to access protected route
  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }

  // Already logged in → trying to access signin/signup
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/signin', '/signup'],
}
