import type { NextConfig } from "next";

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/harit_portfolio" : "");

const nextConfig: NextConfig = {
  output: "export",
  // English and the translated pages have separate root layouts, so the 404 page stands on its own.
  experimental: { globalNotFound: true },
  basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
