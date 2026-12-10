import JsonLd from "./JsonLd";
import { ORGANIZATION_ID } from "@/utils/schema/constants";

interface OfferItem {
  name: string;
  price?: string;
  priceCurrency?: string;
}

interface ServiceSchemaProps {
  /** Назва послуги (динамічно з title сторінки) */
  title: string;
  /** Канонічний URL сторінки послуги */
  url?: string;
  /** Регіон обслуговування */
  areaServed?: string;
  /**
   * Опційний перелік пропозицій для hasOfferCatalog.
   * Наразі в CMS немає поля offers, тому каталог рендериться лише,
   * якщо дані передані явно.
   */
  offers?: OfferItem[];
}

/**
 * Service schema.org для сторінок послуг (задача SEO №8).
 * provider посилається на глобальну сутність #organization з defaultSchema.
 */
export default function ServiceSchema({
  title,
  url,
  areaServed = "København",
  offers,
}: ServiceSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: title,
    ...(url && { url }),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "City", name: areaServed },
  };

  if (offers && offers.length > 0) {
    schema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offer.name,
        },
        ...(offer.price && { price: offer.price }),
        ...(offer.priceCurrency && { priceCurrency: offer.priceCurrency }),
      })),
    };
  }

  return <JsonLd data={schema} />;
}
