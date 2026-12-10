import JsonLd from "./JsonLd";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/utils/schema/constants";

interface WebPageSchemaProps {
  title: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  /** @id головної сутності сторінки (напр. `${url}#service`) */
  mainEntityId?: string;
}

export default function WebPageSchema({
  title,
  url,
  datePublished,
  dateModified,
  mainEntityId,
}: WebPageSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    name: title,
    url,
    inLanguage: "da-DK",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    datePublished,
    dateModified: dateModified ?? datePublished,
    publisher: { "@id": ORGANIZATION_ID },
    ...(mainEntityId && { mainEntity: { "@id": mainEntityId } }),
  };

  return <JsonLd data={schema} />;
}
