import type { NextConfig } from "next"

import { varlockNextConfigPlugin } from "@varlock/nextjs-integration/plugin"

const withVarlock = varlockNextConfigPlugin()

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    authInterrupts: true
  },
  turbopack: {
    rules: {
      "*.css": {
        as: "*.css",
        loaders: ["@tailwindcss/turbopack"]
      }
    }
  },
  images: {
    remotePatterns: [{ hostname: "cdn.discordapp.com" }]
  },
  async headers() {
    return [
      {
        source: "/:dir(weapons|characters)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400"
          }
        ]
      }
    ]
  }
}

export default withVarlock(nextConfig)
