import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes HTML/CSS/JS to `out/`.
  // Cache Components / Partial Prefetching need a server, so they stay off.
  output: "export",
  // No image optimizer in export mode; images are pre-sized in public/.
  images: { unoptimized: true },
  // PostHog endpoints end in a slash (/ingest/e/). Without this, Vercel
  // 308-redirects them to the slashless path before the vercel.json rewrite,
  // adding a round trip to every analytics request.
  skipTrailingSlashRedirect: true,
};

// MDX is imported from src/content (not routed), so pageExtensions stays default.
const withMDX = createMDX({});

export default withMDX(nextConfig);
