import { PUBLIC_ROUTES } from '@/constants/route-constants'

/**
 *
 * @param {string} pathname
 * @returns {bool}
 */
export const checkPublicRoute = (pathname) => {
  return PUBLIC_ROUTES.some((rt) => pathname.startsWith(rt)) || pathname === '/'
}
