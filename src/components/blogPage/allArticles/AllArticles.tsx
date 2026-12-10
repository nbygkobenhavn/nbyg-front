import Link from "next/link";
import Container from "@/components/shared/container/Container";
import type { BlogPostPreview } from "@/types/blogPost";
import { getMoneyPage, getSiloRoot, isOffGeoPost } from "@/utils/blogSilo";

const SILO_LABELS: Record<string, string> = {
  "/byggeydelser/tag": "Tag og tagrenovering",
  "/byggeydelser/terrasser": "Terrasser",
  "/byggeydelser/renovering-af-badeverelse": "Badeværelse",
  "/byggeydelser/renovering-af-lejlighed": "Renovering af lejlighed",
  "/byggeydelser/totalrenovering-af-hus": "Renovering af hus",
};

interface AllArticlesProps {
  posts: BlogPostPreview[] | null | undefined;
}

/**
 * Повний перелік статей на /blog, згрупований за силосами.
 * Пагінація показує лише 12 карток у серверному HTML — решта статей
 * були досяжні для краулерів тільки через sitemap. Цей блок дає
 * кожній статті посилання з /blog під тематичним заголовком групи.
 */
export default function AllArticles({ posts }: AllArticlesProps) {
  const visible = (posts || []).filter(
    (p) => p?.slug && p?.heroTitle && !isOffGeoPost(p.slug)
  );
  if (!visible.length) return null;

  const groups = new Map<string, BlogPostPreview[]>();
  for (const post of visible) {
    const root = getSiloRoot(getMoneyPage(post));
    const key = root && SILO_LABELS[root] ? root : "andet";
    groups.set(key, [...(groups.get(key) || []), post]);
  }

  const order = [...Object.keys(SILO_LABELS), "andet"].filter((key) =>
    groups.has(key)
  );

  return (
    <section aria-labelledby="all-articles-title" className="py-16 lg:py-25">
      <Container>
        <h2
          id="all-articles-title"
          className="mb-10 font-find-sans-pro text-[24px] lg:text-[40px] font-light leading-[120%] uppercase"
        >
          Alle guides
        </h2>
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {order.map((key) => (
            <div key={key}>
              <h3 className="mb-4 text-[18px] lg:text-[20px] font-medium leading-[120%]">
                {key === "andet" ? (
                  "Andre guides"
                ) : (
                  <Link href={key} className="underline-offset-4 hover:underline">
                    {SILO_LABELS[key]}
                  </Link>
                )}
              </h3>
              <ul className="flex flex-col gap-2">
                {(groups.get(key) || []).map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[14px] lg:text-[16px] font-light leading-[130%] underline-offset-4 hover:underline"
                    >
                      {post.heroTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
