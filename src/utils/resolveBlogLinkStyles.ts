import type {
  BlogPostContent,
  BlogPostContentBlock,
  BlogPostLinkMarkDef,
} from "@/types/blogPost";

const LINK_TYPES = new Set(["link", "internalLink"]);

/**
 * Links saved before the "style" field existed have no style. For those we
 * keep the old look (a button) only when the link is the whole text of its
 * block, e.g. a standalone "Beregn pris" line. A link inside a sentence
 * becomes a normal inline text link.
 */
export function resolveBlogLinkStyles(
  content: BlogPostContent[] | undefined
): BlogPostContent[] {
  if (!content) return [];

  return content.map((node) => {
    if (node._type !== "block") return node;
    const block = node as BlogPostContentBlock;
    const markDefs = block.markDefs;
    if (!markDefs?.some((d) => LINK_TYPES.has(d._type) && !d.style)) {
      return node;
    }

    const blockText = block.children
      .map((c) => c.text ?? "")
      .join("")
      .trim();

    const resolved: BlogPostLinkMarkDef[] = markDefs.map((def) => {
      if (!LINK_TYPES.has(def._type) || def.style) return def;
      const linkedText = block.children
        .filter((c) => c.marks?.includes(def._key))
        .map((c) => c.text ?? "")
        .join("")
        .trim();
      const isWholeBlock =
        !block.listItem && linkedText.length > 0 && linkedText === blockText;
      return { ...def, style: isWholeBlock ? "button" : "text" };
    });

    return { ...block, markDefs: resolved };
  });
}
