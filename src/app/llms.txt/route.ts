import { NextResponse } from "next/server";
import { createClient } from "next-sanity";

// Dynamic AI index: service pages and blog posts come from Sanity,
// so new content appears here without code changes.
export const revalidate = 3600;

const SITE_URL = "https://xn--nbygkbenhavn-zjb.dk";

const client = createClient({
  projectId: "fz2ftte6",
  dataset: "production",
  apiVersion: "2023-05-31",
  useCdn: true,
});

type Item = { title?: string; slug?: string; description?: string };
type PageItem = Item & { children?: Item[] };

const QUERY = `{
  "pages": *[_type == "page" && !defined(parent._ref) && defined(slug.current)] | order(menuOrder asc){
    title, "slug": slug.current, "description": seo.metaDescription,
    "children": *[_type == "page" && parent._ref == ^._id && defined(slug.current)] | order(menuOrder asc){
      title, "slug": slug.current, "description": seo.metaDescription
    }
  },
  "posts": *[_type == "blogPost" && defined(slug.current) && !(slug.current match "*bornholm*")] | order(_createdAt desc){
    "title": coalesce(heroTitle, seo.metaTitle), "slug": slug.current, "description": seo.metaDescription
  }
}`;

const clean = (s?: string) => (s || "").replace(/\s+/g, " ").trim();
const line = (title: string | undefined, url: string, description?: string) =>
  `- [${clean(title) || url}](${url})${description ? `: ${clean(description)}` : ""}`;

export async function GET() {
  let data: { pages: PageItem[]; posts: Item[] } = { pages: [], posts: [] };
  try {
    data = (await client.fetch(QUERY)) ?? data;
  } catch (error) {
    console.warn("llms.txt: Sanity fetch failed", error);
  }

  const services = data.pages.flatMap((p) => [
    line(p.title, `${SITE_URL}/byggeydelser/${p.slug}`, p.description),
    ...(p.children || []).map((c) =>
      line(c.title, `${SITE_URL}/byggeydelser/${p.slug}/${c.slug}`, c.description)
    ),
  ]);
  const posts = data.posts.map((p) =>
    line(p.title, `${SITE_URL}/blog/${p.slug}`, p.description)
  );

  const body = `# Nbyg København

> Tømrer- og tagfirma i København (CVR: 38879723). Nyt tag, tagrenovering, terrasser, renovering af badeværelse, totalrenovering af hus og lejlighed for private boligejere i Storkøbenhavn.

## Kontakt
- Telefon: +45 91 84 28 57
- Kontaktformular: ${SITE_URL}/kontakt-os
- Serviceområde: København, Frederiksberg, Amager, Østerbro, Gentofte, Gladsaxe

## Primære sider
- [Forside](${SITE_URL}/)
- [Om os](${SITE_URL}/om-os)
- [Byggeydelser](${SITE_URL}/byggeydelser)
- [Tagprisberegner](${SITE_URL}/tagprisberegner): vejledende pris på nyt tag
- [Terrasseprisberegner](${SITE_URL}/terrasseprisberegner): vejledende pris på ny terrasse
- [Galleri](${SITE_URL}/galleri)
- [Blog](${SITE_URL}/blog)

## Byggeydelser
${services.join("\n")}

## Guides og artikler
${posts.join("\n")}

## Optional
- [Om Nbyg (markdown)](${SITE_URL}/about.md)
- [FAQ (markdown)](${SITE_URL}/faq.md)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
