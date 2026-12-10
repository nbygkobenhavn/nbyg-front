import Link from "next/link";
import Container from "@/components/shared/container/Container";
import type { BlogPostPreview } from "@/types/blogPost";
import { getPostsForServicePath } from "@/utils/blogSilo";

interface ServiceGuidesProps {
  /** Шлях сторінки послуги, напр. "/byggeydelser/tag" або "/byggeydelser/tag/tegltag" */
  servicePath: string;
  serviceTitle: string;
  posts: BlogPostPreview[] | null | undefined;
  limit?: number;
}

/**
 * "Guides om ..." на сторінці послуги: посилання вниз на статті цього силосу.
 * Разом із посиланням статті на сторінку послуги це замикає силос
 * (послуга ↔ статті), і жодна стаття не лишається сиротою.
 * Звичайні <a> у серверному HTML — видно Google і AI-ботам без JS.
 */
export default function ServiceGuides({
  servicePath,
  serviceTitle,
  posts,
  limit = 8,
}: ServiceGuidesProps) {
  const guides = getPostsForServicePath(servicePath, posts).slice(0, limit);
  if (!guides.length) return null;

  return (
    <section aria-labelledby="service-guides-title" className="py-16 lg:py-25">
      <Container>
        <h2
          id="service-guides-title"
          className="mb-8 font-find-sans-pro text-[24px] lg:text-[40px] font-light leading-[120%] uppercase"
        >
          Guides om {serviceTitle.toLowerCase()}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block h-full rounded-[12px] border border-white/15 p-5 transition-colors hover:border-white/40"
              >
                <span className="block mb-2 text-[16px] lg:text-[18px] font-medium leading-[125%]">
                  {post.heroTitle}
                </span>
                {post.heroDescription && (
                  <span className="block text-[14px] font-light leading-[130%] line-clamp-3 opacity-80">
                    {post.heroDescription}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
