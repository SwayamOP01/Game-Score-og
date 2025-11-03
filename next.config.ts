import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only use static export for production builds
  ...(process.env.NODE_ENV === 'production' ? {
    output: 'export', // Required for Netlify static deployment
    images: {
      unoptimized: true, // Required for static export
    },
  } : {}),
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
