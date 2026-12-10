import { createClient } from "next-sanity";
import { SCHEMA_BASE_URL } from "@/utils/schema/constants";

export const revalidate = 86400;

const client = createClient({
  projectId: "fz2ftte6",
  dataset: "production",
  apiVersion: "2023-05-31",
  useCdn: true,
});

type ServicePage = {
  title?: string;
  slug?: string;
  children?: { title?: string; slug?: string }[];
};

type BlogPost = { heroTitle?: string; heroDescription?: string; slug?: string };

type LlmsData = { services: ServicePage[]; posts: BlogPost[] };

const LLMS_QUERY = `{
  "services": *[_type == "page" && !defined(parent._ref)] | order(menuOrder asc, title asc){
    title,
    "slug": slug.current,
    "children": *[_type == "page" && parent._ref == ^._id] | order(menuOrder asc, title asc){
      title,
      "slug": slug.current
    }
  },
  "posts": *[_type == "blogPost" && defined(slug.current)] | order(_createdAt desc){
    heroTitle,
    heroDescription,
    "slug": slug.current
  }
}`;

const BASE = SCHEMA_BASE_URL.replace(/\/+$/, "");
const url = (path: string) => `${BASE}${path}`;
const clean = (text?: string) => (text || "").replace(/\s+/g, " ").trim();

function build(data: LlmsData | null): string {
  const services = (data?.services || []).filter((s) => s.slug);
  const posts = (data?.posts || []).filter((p) => p.slug);

  const serviceLines = services.flatMap((s) => [
    `- [${clean(s.title)}](${url(`/byggeydelser/${s.slug}`)})`,
    ...(s.children || [])
      .filter((c) => c.slug)
      .map(
        (c) =>
          `  - [${clean(c.title)}](${url(`/byggeydelser/${s.slug}/${c.slug}`)})`
      ),
  ]);

  const postLines = posts.map((p) => {
    const desc = clean(p.heroDescription);
    return `- [${clean(p.heroTitle)}](${url(`/blog/${p.slug}`)})${desc ? `: ${desc}` : ""}`;
  });

  return [
    "# Nbyg København",
    "",
    "> Tømrer- og tagfirma i København. Nbyg udfører tagarbejde, renovering af badeværelser, lejligheder og huse samt terrassebyggeri for private boligejere i Storkøbenhavn.",
    "",
    "Virksomhed: Nbyg Bornholm ApS, CVR 38879723. Telefon: +45 91 84 28 57.",
    "Serviceområde: København, Frederiksberg, Amager, Østerbro, Gentofte, Gladsaxe og omegn.",
    "",
    "## Hovedsider",
    `- [Forside](${url("/")})`,
    `- [Byggeydelser](${url("/byggeydelser")})`,
    `- [Om os](${url("/om-os")})`,
    `- [Kontakt](${url("/kontakt-os")})`,
    `- [Projekter](${url("/projects")})`,
    `- [Galleri](${url("/galleri")})`,
    "",
    "## Prisberegnere",
    `- [Tagprisberegner](${url("/tagprisberegner")}): beregn en vejledende pris på nyt tag`,
    `- [Terrasseprisberegner](${url("/terrasseprisberegner")}): beregn en vejledende pris på ny terrasse`,
    "",
    "## Ydelser",
    ...serviceLines,
    "",
    "## Blog",
    `- [Alle artikler](${url("/blog")})`,
    ...postLines,
    "",
    "## Optional",
    `- [Om Nbyg (markdown)](${url("/about.md")})`,
    `- [Ofte stillede spørgsmål (markdown)](${url("/faq.md")})`,
    `- [Sitemap](${url("/sitemap.xml")})`,
    "",
  ].join("\n");
}

export async function GET() {
  let data: LlmsData | null = null;
  try {
    data = await client.fetch<LlmsData>(LLMS_QUERY);
  } catch (error) {
    console.warn("llms.txt: Sanity fetch failed:", error);
  }

  return new Response(build(data), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}
