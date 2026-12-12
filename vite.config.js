import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { gallery } from "./src/galleryData.js";
import { social } from "./src/social.js";

// Single source of truth for the website address.
// 1) VITE_SITE_URL (set this in Vercel when you attach a custom domain)
// 2) Vercel's automatic production URL (e.g. kore-xxx.vercel.app)
// 3) fallback
const clean = (u) => u.replace(/\/+$/, "");
const SITE = clean(
  process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    "https://korefitness.club"
);

const pages = [
  { path: "/", priority: "1.0", freq: "weekly" },
  { path: "/about", priority: "0.8", freq: "monthly" },
  { path: "/trainers", priority: "0.7", freq: "monthly" },
  { path: "/trainers/mrs-tajammul", priority: "0.6", freq: "monthly" },
  { path: "/gallery", priority: "0.8", freq: "monthly", images: true },
  { path: "/plans", priority: "0.9", freq: "monthly" },
  { path: "/contact", priority: "0.9", freq: "yearly" }
];

function seoFiles() {
  return {
    name: "kore-seo-files",
    transformIndexHtml: (html) =>
      html
        .replaceAll("__SITE_URL__", SITE)
        .replace("__SAME_AS__", JSON.stringify(Object.values(social).filter(Boolean))),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
        .map((p) => {
          const imgs = p.images
            ? gallery
                .filter((g) => g.type === "photo")
                .map(
                  (g) =>
                    `    <image:image>\n      <image:loc>${SITE}${g.src}</image:loc>\n      <image:title>${g.title}</image:title>\n    </image:image>`
                )
                .join("\n") + "\n" +
              gallery
                .filter((g) => g.type === "video")
                .map(
                  (g) =>
                    `    <video:video>\n      <video:thumbnail_loc>${SITE}${g.poster}</video:thumbnail_loc>\n      <video:title>${g.title} - Kore Fitness Club</video:title>\n      <video:description>${g.alt}</video:description>\n      <video:content_loc>${SITE}${g.src}</video:content_loc>\n      <video:duration>${g.duration}</video:duration>\n    </video:video>`
                )
                .join("\n") + "\n"
            : "";
          return `  <url>\n    <loc>${SITE}${p.path === "/" ? "/" : p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.freq}</changefreq>\n    <priority>${p.priority}</priority>\n${imgs}  </url>`;
        })
        .join("\n");
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls}\n</urlset>\n`;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  define: { __SITE_URL__: JSON.stringify(SITE) }
});
