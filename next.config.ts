import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 2026-12-02: merged into how-much-mulch-do-i-need
      {
        source: '/guides/how-to-calculate-mulch',
        destination: '/guides/how-much-mulch-do-i-need',
        permanent: true,
      },
    ]
  },
}
export default nextConfig
