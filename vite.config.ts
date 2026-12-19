import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { business as b } from "./src/config/business";
const live = !b.demoMode && /^https:\/\//.test(b.canonical);
const data = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: b.businessName,
  url: b.canonical,
  telephone: b.phone,
  sameAs: [b.instagram],
  hasMap: b.googleMaps,
  address: {
    "@type": "PostalAddress",
    streetAddress: b.address + ", " + b.landmark,
    addressLocality: b.location,
    addressRegion: b.region,
    postalCode: b.postal,
    addressCountry: "IN",
  },
};
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "local-seo",
      transformIndexHtml(html) {
        return html.replace(
          "<!--seo-->",
          `<title>${b.title}</title><meta name="description" content="${b.description}"><meta property="og:title" content="${b.title}"><meta property="og:description" content="${b.description}"><meta property="og:type" content="website"><meta name="robots" content="${live ? "index, follow" : "noindex, nofollow"}">` +
            (live
              ? `<link rel="canonical" href="${b.canonical}"><meta property="og:url" content="${b.canonical}"><script type="application/ld+json">${JSON.stringify(data)}</script>`
              : ""),
        );
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source:
            "User-agent: *\n" +
            (live
              ? "Allow: /\nSitemap: " + new URL("/sitemap.xml", b.canonical)
              : "Disallow: /"),
        });
        if (live)
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${b.canonical}</loc></url></urlset>`,
          });
      },
    },
  ],
});
