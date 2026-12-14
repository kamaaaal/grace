import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * - output: 'export' + trailingSlash → emits out/<route>/index.html per route
 *   (directory-style URLs that Pages serves correctly without rewrites).
 * - images.unoptimized → no image server on Pages; public/images/ files are
 *   already optimised (~170KB plates, 343KB hero).
 * - cacheComponents/partialPrefetching are unsupported with static exports
 *   (Next 16 docs: app/guides/static-exports) — must stay off.
 * - basePath defaults to "" (root <username>.github.io repo). If this app is
 *   ever hosted as a project site under /<repo>/, set
 *   NEXT_PUBLIC_BASE_PATH=/<repo> at build time — the GitHub Actions workflow
 *   does this automatically for non-root repos.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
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
