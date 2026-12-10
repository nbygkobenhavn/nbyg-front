import type { DynamicPage } from "@/types/dynamicPage";

export type SearchGroup = "Byggeydelser" | "Områder" | "Blog" | "Projekter" | "Sider";

export interface SearchItem {
    title: string;
    href: string;
    group: SearchGroup;
    description?: string;
}

/** Blog posts and projects, loaded on first open through /api/search-index. */
export const SEARCH_INDEX_QUERY = `{
  "posts": *[_type == "blogPost" && defined(slug.current)] | order(_createdAt desc){
    "title": heroTitle,
    "description": heroDescription,
    "slug": slug.current
  },
  "projects": *[_type == "projectPage" && defined(slug.current)]{
    title,
    "slug": slug.current,
    "parent": parent->slug.current
  }
}`;

export interface SearchIndexResponse {
    posts?: { title?: string; description?: string; slug: string }[];
    projects?: { title?: string; slug: string; parent?: string | null }[];
}

const STATIC_PAGES: SearchItem[] = [
    { title: "Pris på nyt tag – tagprisberegner", href: "/tagprisberegner", group: "Sider", description: "Beregn prisen på nyt tag" },
    { title: "Pris på terrasse – terrasseprisberegner", href: "/terrasseprisberegner", group: "Sider", description: "Beregn prisen på ny terrasse" },
    { title: "Alle byggeydelser", href: "/byggeydelser", group: "Sider" },
    { title: "Projekter", href: "/projects", group: "Sider" },
    { title: "Galleri", href: "/galleri", group: "Sider", description: "Billeder af vores arbejde" },
    { title: "Blog og guides", href: "/blog", group: "Sider" },
    { title: "Om os", href: "/om-os", group: "Sider" },
    { title: "Kontakt os", href: "/kontakt-os", group: "Sider", description: "Få et uforpligtende tilbud, telefon og e-mail" },
];

export function buildBaseIndex(pages: DynamicPage[]): SearchItem[] {
    const items: SearchItem[] = [];
    for (const page of pages ?? []) {
        if (!page.slug) continue;
        const isRegions = page.slug === "regioner";
        items.push({
            title: page.title,
            href: `/byggeydelser/${page.slug}`,
            group: isRegions ? "Områder" : "Byggeydelser",
        });
        for (const child of page.children ?? []) {
            if (!child.slug) continue;
            items.push({
                title: isRegions ? child.title : `${child.title} – ${page.title}`,
                href: `/byggeydelser/${page.slug}/${child.slug}`,
                group: isRegions ? "Områder" : "Byggeydelser",
            });
        }
    }
    return [...items, ...STATIC_PAGES];
}

export function buildRemoteIndex(data: SearchIndexResponse | null): SearchItem[] {
    if (!data) return [];
    const posts: SearchItem[] = (data.posts ?? [])
        .filter((p) => p.title)
        .map((p) => ({
            title: p.title as string,
            description: p.description,
            href: `/blog/${p.slug}`,
            group: "Blog",
        }));
    const projects: SearchItem[] = (data.projects ?? [])
        .filter((p) => p.title)
        .map((p) => ({
            title: p.title as string,
            href: p.parent ? `/projects/${p.parent}/${p.slug}` : `/projects/${p.slug}`,
            group: "Projekter",
        }));
    return [...posts, ...projects];
}

/** Lowercase, and fold Danish letters so "badevaerelse" finds "badeværelse". */
export function normalize(text: string): string {
    return text
        .toLowerCase()
        .replace(/æ/g, "ae")
        .replace(/ø/g, "o")
        .replace(/å/g, "a")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9 ]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// Danish filler words that spoken queries often contain.
const STOP_WORDS = new Set([
    "jeg", "vi", "vil", "gerne", "have", "har", "en", "et", "af", "til", "pa",
    "og", "om", "hvad", "hvor", "hvordan", "hvem", "min", "mit", "mine", "vores",
    "det", "den", "der", "de", "er", "for", "med", "kan", "skal", "som", "at",
    "mig", "os", "jer", "noget", "nogen", "soeg", "sog", "find", "finde", "vis",
]);

export function searchItems(items: SearchItem[], query: string): SearchItem[] {
    const terms = normalize(query)
        .split(" ")
        .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
    if (terms.length === 0) return [];

    const scored: { item: SearchItem; score: number }[] = [];
    for (const item of items) {
        const title = normalize(item.title);
        const desc = normalize(item.description ?? "");
        let score = 0;
        let matched = 0;
        for (const term of terms) {
            // Match word stems too: "tage" finds "tag", "terrassen" finds "terrasse".
            const stem = term.length > 5 ? term.slice(0, term.length - 2) : term;
            if (title.includes(term)) {
                score += title.startsWith(term) ? 6 : 4;
                matched++;
            } else if (title.includes(stem)) {
                score += 3;
                matched++;
            } else if (desc.includes(term) || desc.includes(stem)) {
                score += 1;
                matched++;
            }
        }
        // Require most of the spoken words to match: voice queries contain filler words.
        if (matched >= Math.max(1, Math.ceil(terms.length * 0.5))) {
            if (item.group === "Byggeydelser" || item.group === "Områder") score += 1;
            scored.push({ item, score });
        }
    }
    return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
}
