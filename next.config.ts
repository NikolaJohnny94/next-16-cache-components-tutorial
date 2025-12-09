import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    itemsOuterScope: {
      stale: 5,
      revalidate: 15,
      expire: 86400,
    },
    itemsInnerScope: {
      stale: 3,
      revalidate: 5,
      expire: 43200,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/u/**',
      },
    ],
  },
}

export default nextConfig
