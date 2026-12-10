/**
 * Короткі slug-и статей (без помилок транслітерації æ/ø/å) → старий slug у Sanity.
 *
 * Редірект робиться в самій сторінці статті, а не в next.config.ts: статичний
 * 301 вів старий URL на новий, якого ще не було в Sanity (404 на 8 статтях).
 * Тепер логіка залежить від того, що реально опубліковано:
 *  - у Sanity ще старий slug → стаття відкривається за старим URL як і раніше;
 *  - slug у Sanity змінили на новий → старий URL віддає 301 на новий.
 * Ключ — старий slug, значення — новий.
 */
export const BLOG_SLUG_RENAMES: Record<string, string> = {
  "tegltag-klassisk-dansk-taglsning-med-lang-levetid": "tegltag-guide",
  "tegltag-vs-eternittag-den-ultimative-guide": "tegltag-vs-eternittag",
  "badevrelsesrenovering-i-kobenhavn": "badevaerelsesrenovering-kobenhavn",
  "treterrasse-vs-komposit": "traeterrasse-vs-komposit",
  "traterrasse-eller-fliseterrasse": "traeterrasse-eller-fliseterrasse",
  "nyt-tag-pa-sommerhuset": "nyt-tag-paa-sommerhuset",
  "hvornar-er-udskiftning-af-tagplader": "udskiftning-af-tagplader",
  "totalrenovering-af-sommerhus-nbygkobenhavn": "totalrenovering-af-sommerhus",
};

/** Усі slug-и, під якими стаття могла бути відома (старий ↔ новий). */
export function getSlugAliases(slug: string): string[] {
  const aliases = new Set<string>();
  if (BLOG_SLUG_RENAMES[slug]) aliases.add(BLOG_SLUG_RENAMES[slug]);
  for (const [oldSlug, newSlug] of Object.entries(BLOG_SLUG_RENAMES)) {
    if (newSlug === slug) aliases.add(oldSlug);
  }
  return [...aliases];
}
