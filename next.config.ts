import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: `npm run build` writes the whole site to ./out.
 * There is no server, so the contact form posts to sylphcorps.com (see site.contactEndpoint).
 */
const nextConfig: NextConfig = {
  output: "export",
  // /careers/ → careers/index.html, which GitHub Pages serves without a folder/file clash.
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
