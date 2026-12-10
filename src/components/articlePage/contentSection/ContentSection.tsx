import { BlogPost } from "@/types/blogPost";
import { PortableText } from "@portabletext/react";
import { getBlogPortableTextComponents } from "../portableTextComponents/blogPortableTextComponents";
import type { BlogHeading } from "@/utils/blogHeadings";

interface ContentSectionProps {
  article: BlogPost;
  headings?: BlogHeading[];
}

export default function ContentSection({
  article,
  headings = [],
}: ContentSectionProps) {
  const headingIds = Object.fromEntries(headings.map((h) => [h.key, h.id]));

  return (
    <section
      className={
        headings.length >= 3 ? "pt-10 pb-25 lg:pt-12 lg:pb-0" : "py-25 lg:pt-20 lg:pb-0"
      }
    >
      <div className="prose prose-lg max-w-none min-w-0 overflow-x-visible [&_figure]:mx-0 [&_figure]:max-w-none [&_img]:mx-0 [&_img]:max-w-full [&_img]:w-full">
        <PortableText
          value={
            article.content as unknown as Parameters<
              typeof PortableText
            >[0]["value"]
          }
          components={getBlogPortableTextComponents(article.slug, headingIds)}
        />
      </div>
    </section>
  );
}
