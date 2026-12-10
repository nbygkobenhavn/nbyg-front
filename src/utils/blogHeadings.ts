import type { BlogPostContent } from "@/types/blogPost";

export interface BlogHeading {
  key: string;
  id: string;
  text: string;
}

const DANISH: Record<string, string> = { æ: "ae", ø: "o", å: "aa" };

function toAnchor(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[æøå]/g, (ch) => DANISH[ch])
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "afsnit"
  );
}

/**
 * H2-заголовки статті з унікальними id для якорів. Той самий список
 * використовують зміст («Indhold i artiklen») і рендер H2, тому id збігаються.
 */
export function getBlogH2Headings(content: BlogPostContent[] = []): BlogHeading[] {
  const used = new Map<string, number>();
  const headings: BlogHeading[] = [];

  for (const block of content) {
    const b = block as unknown as {
      _type?: string;
      _key?: string;
      style?: string;
      children?: Array<{ text?: string }>;
    };
    if (b._type !== "block" || b.style !== "h2" || !b._key) continue;

    const text = (b.children ?? [])
      .map((child) => child.text ?? "")
      .join("")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) continue;

    const base = toAnchor(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    headings.push({ key: b._key, id: count ? `${base}-${count + 1}` : base, text });
  }

  return headings;
}
