import type { BlogPostContent, BlogPostContentImage } from "@/types/blogPost";

export type BlogImageGrid = {
  _type: "imageGrid";
  _key: string;
  images: BlogPostContentImage[];
};

/**
 * 2–3 billeder lagt direkte efter hinanden i Sanity vises som et galleri
 * (række med ens beskæring). Længere serier deles op i rækker af 3.
 */
export function groupBlogImages(
  content: BlogPostContent[]
): (BlogPostContent | BlogImageGrid)[] {
  const out: (BlogPostContent | BlogImageGrid)[] = [];
  let run: BlogPostContentImage[] = [];

  const flush = () => {
    if (run.length === 1) out.push(run[0]);
    else if (run.length > 1) {
      for (let i = 0; i < run.length; i += 3) {
        const chunk = run.slice(i, i + 3);
        if (chunk.length === 1) out.push(chunk[0]);
        else
          out.push({ _type: "imageGrid", _key: `grid-${chunk[0]._key}`, images: chunk });
      }
    }
    run = [];
  };

  for (const node of content) {
    if (node._type === "image") run.push(node as BlogPostContentImage);
    else {
      flush();
      out.push(node);
    }
  }
  flush();
  return out;
}
