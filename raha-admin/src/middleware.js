import { NextResponse } from 'next/server'

import { accessTokenKey } from './constants/constants'
import USER_PERMISSIONS from './constants/permissions/userPermissions'

const publicRoutes = ['/login']

export default function middleware(request) {
  const pathname = request.nextUrl.pathname

  const response = NextResponse.next()

  const loginUrl = new URL('/login', request.url)
  const isPublicRoute = publicRoutes.some((rt) => pathname.startsWith(rt))
  const accessToken = request.cookies.get(accessTokenKey)?.value

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isPublicRoute) {
    if (accessToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  } else {
    if (accessToken) {
      if (
        !USER_PERMISSIONS['admin']?.some((each) =>
          pathname?.startsWith(each?.path)
        )
      ) {
        return NextResponse.redirect(new URL('/forbidden', request?.url))
      }
    } else {
      return NextResponse.redirect(loginUrl)
    }
  }

  return response
}

export const config = {
  matcher: [
    '/',
    '/(ar|en)/:path*',
    '/((?!_next/static|_next/image|favicon.ico|api|auth-session|_vercel|.*\\..*).*)'
  ]
}
