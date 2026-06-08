import { NextResponse } from 'next/server'
import { accessTokenKey } from './constants/api-constants'
import { checkPublicRoute } from './helpers/auth/check-public-route'
import {
  DEFAULT_PUBLIC_ROUTE,
  PROTECTED_BASE_ROUTE
} from './constants/route-constants'

export default async function middleware(request) {
  const { pathname } = request.nextUrl

  const isPublicRoute = checkPublicRoute(pathname)
  if (isPublicRoute) {
    return NextResponse.next()
  }

  const isProtectedRoute = pathname.startsWith(PROTECTED_BASE_ROUTE)
  if (isProtectedRoute) {
    const accessToken = request.cookies.get(accessTokenKey)?.value
    if (!accessToken) {
      return NextResponse.redirect(new URL(DEFAULT_PUBLIC_ROUTE, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'] // all pages, skip static files/_next
}
