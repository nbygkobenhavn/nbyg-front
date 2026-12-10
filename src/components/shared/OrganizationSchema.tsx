import JsonLd from "./JsonLd";
import { ORGANIZATION_ID, SCHEMA_BASE_URL } from "@/utils/schema/constants";
import { CONTACT_PHONE, EMAIL } from "@/constants/constants";
import { reviewsData } from "@/components/homePage/reviews/reviewsData";
import type { DynamicPage } from "@/types/dynamicPage";

interface OrganizationSchemaProps {
  services?: DynamicPage[] | null;
}

/**
 * Глобальне збагачення сутності #organization (рендериться в layout на всіх сторінках):
 * контакти, каталог послуг із Sanity (меню «Byggeydelser») і рейтинг.
 * Базові поля (назва, адреса, logo, sameAs) — у defaultSchema / Sanity-схемі.
 */
export default function OrganizationSchema({ services }: OrganizationSchemaProps) {
  const ratings = reviewsData
    .map((review) => review.rating)
    .filter((rating): rating is number => typeof rating === "number");
  const ratingValue = ratings.length
    ? (ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(1)
    : null;

  const serviceList = (services || []).filter((s) => s?.slug && s?.title);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "RoofingContractor"],
    "@id": ORGANIZATION_ID,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONTACT_PHONE,
      email: EMAIL,
      areaServed: "DK",
      availableLanguage: ["da", "en"],
      url: `${SCHEMA_BASE_URL}/kontakt-os`,
    },
    ...(serviceList.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Byggeydelser i København",
        url: `${SCHEMA_BASE_URL}/byggeydelser`,
        itemListElement: serviceList.map((service) => {
          const url = `${SCHEMA_BASE_URL}/byggeydelser/${service.slug}`;
          const children = (service.children || []).filter(
            (c) => c?.slug && c?.title
          );
          return children.length
            ? {
                "@type": "OfferCatalog",
                name: service.title,
                url,
                itemListElement: children.map((child) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: child.title,
                    url: `${url}/${child.slug}`,
                  },
                })),
              }
            : {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: service.title, url },
              };
        }),
      },
    }),
    ...(ratingValue && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue,
        reviewCount: String(ratings.length),
        bestRating: "5",
        worstRating: "1",
      },
    }),
  };

  return <JsonLd data={schema} />;
}
