import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // One root layout per language means there is no shared root for 404s;
  // app/global-not-found.tsx renders unmatched URLs with the full site shell.
  experimental: { globalNotFound: true },
};

export default config;
