import type { NextConfig } from 'next'

const KANOTES_HOST = 'kanotes.leph.dev'
const onKanotes = [{ type: 'host' as const, value: KANOTES_HOST }]
const onPortfolio = [{ type: 'host' as const, value: '(www\\.)?leph\\.dev' }]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The site used to have Works and Posts pages; keep old links working.
      { source: '/works/:path*', destination: '/', permanent: true },
      { source: '/posts/:path*', destination: '/', permanent: true },
      // The Kanotes landing lives on its own subdomain. The privacy policy stays
      // reachable at /apps/kanotes/privacy on both hosts.
      {
        source: '/apps/kanotes',
        has: onPortfolio,
        destination: `https://${KANOTES_HOST}`,
        permanent: true
      },
      {
        source: '/apps/kanotes',
        has: onKanotes,
        destination: '/',
        permanent: true
      }
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: onKanotes, destination: '/apps/kanotes' },
        {
          source: '/privacy',
          has: onKanotes,
          destination: '/apps/kanotes/privacy'
        }
      ]
    }
  }
}

export default nextConfig
