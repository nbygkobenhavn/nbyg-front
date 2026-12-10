import JsonLd from "./JsonLd";
import { ORGANIZATION_ID } from "@/utils/schema/constants";

interface ArticleSchemaProps {
  headline: string;
  description?: string;
  url: string;
  timeRequired?: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
}

/**
 * BlogPosting для статей блогу. author/publisher — посилання на єдину сутність
 * #organization (назва, логотип і контакти беруться звідти).
 */
export default function ArticleSchema({
  headline,
  description,
  url,
  timeRequired,
  datePublished,
  dateModified,
  imageUrl,
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    ...(description && { description }),
    ...(timeRequired && { timeRequired }),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "da-DK",
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Nbyg København",
      url: "https://xn--nbygkbenhavn-zjb.dk/om-os",
    },
    publisher: { "@id": ORGANIZATION_ID },
    ...(imageUrl && {
      image: {
        "@type": "ImageObject",
        url: imageUrl,
      },
    }),
  };

  return <JsonLd data={schema} />;
}
