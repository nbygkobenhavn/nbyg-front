import type { NextConfig } from "next";

/**
 * 301-редиректи старих URL статей блогу після виправлення slug-ів
 * (помилки транслітерації æ/ø/å, задовгі slug-и). Старий URL → новий.
 * Додаючи рядок, переконайтесь, що новий slug уже опублікований у Sanity.
 */
const BLOG_SLUG_REDIRECTS: Record<string, string> = {
  "sadan-vlger-du-et-nyt-tag": "sadan-velger-du-et-nyt-tag",
  "tegltag-klassisk-dansk-taglsning-med-lang-levetid": "tegltag-guide",
  "tegltag-vs-eternittag-den-ultimative-guide": "tegltag-vs-eternittag",
  "badevrelsesrenovering-i-kobenhavn": "badevaerelsesrenovering-kobenhavn",
  "treterrasse-vs-komposit": "traeterrasse-vs-komposit",
  "traterrasse-eller-fliseterrasse": "traeterrasse-eller-fliseterrasse",
  "nyt-tag-pa-sommerhuset": "nyt-tag-paa-sommerhuset",
  "hvornar-er-udskiftning-af-tagplader": "udskiftning-af-tagplader",
  "totalrenovering-af-sommerhus-nbygkobenhavn": "totalrenovering-af-sommerhus",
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
