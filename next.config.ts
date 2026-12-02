import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Helt statisk sajt: `next build` skriver HTML/CSS/JS till out/.
  // Ingen server-rendering, inga API-routes – passar Cloudflare Workers static assets.
  output: "export",

  // next/image kan inte optimera bilder i en statisk export.
  images: { unoptimized: true },

  // Ingen avslutande snedstreck: /lampor blir out/lampor.html,
  // så gamla adresser som /lampor.html finns kvar som riktiga filer.
  trailingSlash: false,

  // Egen 404-sida i app/global-not-found.tsx (behövs eftersom sajten och
  // admin har varsin root-layout). Blir out/404.html.
  experimental: { globalNotFound: true },
};

export default nextConfig;
