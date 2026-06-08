/** @type {import('next').NextConfig} */

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || ''
const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || ''

const imageDomain = imageBaseUrl.replace('https://', '')
const r2PublicDomain = r2PublicUrl.replace('https://', '')

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost'
      },
      {
        protocol: 'https',
        hostname: imageDomain
      },
      {
        protocol: 'https',
        hostname: r2PublicDomain
      },
      {
        protocol: 'https',
        hostname: 'api.daman4less.com'
      },
      {
        protocol: 'https',
        hostname: 'api.raha.lumicorex.com'
      }
    ]
  }
}

export default nextConfig
