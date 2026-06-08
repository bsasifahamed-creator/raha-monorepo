/** @type {import('next').NextConfig} */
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
      // {
      //   protocol: 'https',
      //   hostname: 'api.daman4less.com'
      // },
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
