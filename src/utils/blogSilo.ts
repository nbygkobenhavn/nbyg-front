import type { BlogPostPreview } from "@/types/blogPost";

/**
 * Силоси блогу: кожна стаття веде на ОДНУ головну сторінку послуги
 * (перше посилання /byggeydelser/... у тексті статті, поле moneyLinks з GROQ).
 * З цього будуємо "павутинку": стаття → схожі статті того ж силосу,
 * сторінка послуги → її статті, /blog → усі статті згруповані за силосом.
 */

/**
 * Сторінки послуг з борнхольмським контентом: лишаються на сайті й у меню,
 * але не індексуються і не йдуть у sitemap (гео-ізоляція Копенгагена).
 */
export const OFF_GEO_SERVICE_SLUGS = ["renovering-af-sommerhus"];

/** Статті про Борнхольм живуть в окремому силосі (n-byg.dk), не в Копенгагені. */
export function isOffGeoPost(slug?: string | null): boolean {
  return Boolean(slug && /bornholm/i.test(slug));
}

/** Головна сторінка послуги статті: перше посилання на /byggeydelser/<slug>... */
export function getMoneyPage(post: Pick<BlogPostPreview, "moneyLinks">): string | null {
  const link = (post.moneyLinks || []).find(
    (href) => typeof href === "string" && /^\/byggeydelser\/[^/]+/.test(href)
  );
  return link ? link.replace(/[?#].*$/, "").replace(/\/+$/, "") : null;
}

/** Верхній рівень силосу: /byggeydelser/tag/tegltag → /byggeydelser/tag */
export function getSiloRoot(moneyPage: string | null): string | null {
  if (!moneyPage) return null;
  const match = moneyPage.match(/^\/byggeydelser\/[^/]+/);
  return match ? match[0] : null;
}

/** Схожі статті: спершу та сама сторінка послуги, далі той самий силос, далі нові. */
export function getRelatedPosts(
  current: { slug: string; moneyLinks?: (string | null)[] | null },
  posts: BlogPostPreview[] | null | undefined,
  limit = 10
): BlogPostPreview[] {
  const pool = (posts || []).filter(
    (p) => p?.slug && p.slug !== current.slug && !isOffGeoPost(p.slug)
  );
  const money = getMoneyPage(current);
  const root = getSiloRoot(money);

  const sameMoney = pool.filter((p) => money && getMoneyPage(p) === money);
  const sameSilo = pool.filter(
    (p) => root && !sameMoney.includes(p) && getSiloRoot(getMoneyPage(p)) === root
  );
  const rest = pool.filter((p) => !sameMoney.includes(p) && !sameSilo.includes(p));

  return [...sameMoney, ...sameSilo, ...rest].slice(0, limit);
}

/** Статті, що підтримують сторінку послуги (сама сторінка або її підсторінки). */
export function getPostsForServicePath(
  path: string,
  posts: BlogPostPreview[] | null | undefined
): BlogPostPreview[] {
  const normalized = path.replace(/\/+$/, "");
  return (posts || []).filter((p) => {
    if (!p?.slug || isOffGeoPost(p.slug)) return false;
    const money = getMoneyPage(p);
    return Boolean(
      money && (money === normalized || money.startsWith(`${normalized}/`))
    );
  });
}

export function hasPostsForServicePath(
  path: string,
  posts: BlogPostPreview[] | null | undefined
): boolean {
  return getPostsForServicePath(path, posts).length > 0;
}
