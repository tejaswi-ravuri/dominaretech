import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets a second preview server use its own build folder (NEXT_DIST_DIR=.next-preview)
  // without clobbering the main `.next` used by `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
}

export default nextConfig
