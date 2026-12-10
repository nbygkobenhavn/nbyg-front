import type { NextConfig } from "next";

/**
 * 301-редиректи URL статей, яких більше немає в Sanity.
 * Перейменування slug-ів (старий ↔ новий) обробляє сама сторінка статті:
 * див. src/utils/blogSlugRedirects.ts — там редірект іде лише на slug,
 * який реально опублікований (статичні правила тут давали 404).
 */
const BLOG_SLUG_REDIRECTS: Record<string, string> = {
  "sadan-vlger-du-et-nyt-tag": "sadan-velger-du-et-nyt-tag",
  // Злита в хаб «nyt tag» (канібалізація): унікальні розділи й FAQ перенесені
  // в sadan-velger-du-et-nyt-tag, внутрішні посилання перенаправлені туди.
  "nyt-tag-komplet-guide-til-valg": "sadan-velger-du-et-nyt-tag",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(BLOG_SLUG_REDIRECTS).map(([from, to]) => ({
      source: `/blog/${from}`,
      destination: `/blog/${to}`,
      statusCode: 301 as const,
    }));
  },
  images: {
    formats: ["image/webp"],
    // Quality values passed via the `quality` prop must be allow-listed here.
    qualities: [75, 80, 85, 90],
    // Sanity CDN photography renders through `SanityImage` (plain `<img>` +
    // Sanity's own resize API), never through `/_next/image`. Remaining
    // `next/image` usage is local/static assets only.
  },
  async headers() {
    return [
      {
        // Service worker must never be served stale, or PWA updates get stuck
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: "<https://cdn.sanity.io>; rel=preconnect; crossorigin",
          },
        ],
      },
    ];
  },
  // Канонікалізація хоста (www → non-www, задача SEO №1) виконується на рівні
  // хостинг-платформи: встановіть основним доменом xn--nbygkbenhavn-zjb.dk (non-www),
  // і платформа сама редіректить www → non-www.
  // НЕ дублюйте цей редірект тут: разом із редіректом платформи він утворює
  // нескінченний цикл (ERR_TOO_MANY_REDIRECTS).
};

export default nextConfig;
