import type { BlogPost } from "@/types/blogPost";

export const BLOG_AUTHOR_NAME = "Nbyg København";

const WORDS_PER_MINUTE = 200;

/** Læsetid beregnet ud fra al tekst i artiklens Portable Text. */
export function getReadingMinutes(content: BlogPost["content"]): number {
  const text = (content ?? [])
    .map((block) =>
      "children" in block && Array.isArray(block.children)
        ? block.children.map((c: { text?: string }) => c.text ?? "").join(" ")
        : ""
    )
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("da-DK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Copenhagen",
  }).format(new Date(iso));

interface ArticleMetaProps {
  publishedAt?: string;
  updatedAt?: string;
  content: BlogPost["content"];
}

/** Forfatter, udgivelses-/opdateringsdato og læsetid over artiklen. */
export default function ArticleMeta({
  publishedAt,
  updatedAt,
  content,
}: ArticleMetaProps) {
  if (!publishedAt) return null;
  const showUpdated =
    updatedAt && formatDate(updatedAt) !== formatDate(publishedAt);

  return (
    <p className="mt-8 mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[14px] lg:text-[16px] text-white/70">
      <span>
        Af <a href="/om-os" className="underline underline-offset-4">{BLOG_AUTHOR_NAME}</a>
      </span>
      <span>
        Udgivet <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      </span>
      {showUpdated && (
        <span>
          Opdateret <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
        </span>
      )}
      <span>{getReadingMinutes(content)} min. læsning</span>
    </p>
  );
}
