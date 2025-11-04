import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Do NOT use static export; we rely on Netlify's Next.js plugin to deploy server routes
  images: {
    unoptimized: true,
  },
  outputFileTracingExcludes: {
    "**/*": [
      "public/uploads/**",
    ],
  },
  // Add empty turbopack config to silence the error
  turbopack: {},
  // Webpack configuration for server-side
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push(
        /^[^/].*$/ // Externalize all non-absolute paths (i.e., node_modules)
      );
    }
    return config;
  },
};

export default nextConfig;
