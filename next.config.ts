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
};

export default nextConfig;
