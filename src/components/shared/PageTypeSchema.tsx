import JsonLd from "./JsonLd";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/utils/schema/constants";

interface PageTypeSchemaProps {
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  url: string;
  name: string;
  description?: string;
  /** Для CollectionPage: елементи списку (статті, проєкти) */
  items?: Array<{ name: string; url: string }>;
}

/** Тип сторінки (AboutPage / ContactPage / CollectionPage) з прив'язкою до сайту й компанії. */
export default function PageTypeSchema({
  type,
  url,
  name,
  description,
  items,
}: PageTypeSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": url,
    url,
    name,
    inLanguage: "da-DK",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    ...(description && { description }),
  };

  if (items?.length) {
    schema.mainEntity = {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    };
  }

  return <JsonLd data={schema} />;
}
