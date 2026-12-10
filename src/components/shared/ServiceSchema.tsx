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
  /** Регіон обслуговування (за замовчуванням — копенгагенська зона, як у #organization) */
  areaServed?: string;
  description?: string;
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
  areaServed,
  description,
  offers,
}: ServiceSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    // @id дає змогу WebPage (mainEntity) і каталогу компанії посилатися на послугу
    ...(url && { "@id": `${url}#service`, url }),
    name: title,
    serviceType: title,
    ...(description && { description }),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areaServed
      ? { "@type": "Place", name: areaServed }
      : [
          { "@type": "City", name: "København" },
          { "@type": "City", name: "Frederiksberg" },
          { "@type": "AdministrativeArea", name: "Region Hovedstaden" },
        ],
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
