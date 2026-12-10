import JsonLd from "./JsonLd";
import defaultSchema from "@/data/defaultSchema.json";
import { ORGANIZATION_ID, SCHEMA_BASE_URL } from "@/utils/schema/constants";
import { CONTACT_PHONE, EMAIL } from "@/constants/constants";
import { schemaReviews } from "@/components/homePage/reviews/schemaReviews";
import type { DynamicPage } from "@/types/dynamicPage";

interface OrganizationSchemaProps {
  services?: DynamicPage[] | null;
}

/**
 * Глобальне збагачення сутності #organization (рендериться в layout на всіх сторінках):
 * контакти, каталог послуг із Sanity (меню «Byggeydelser») і рейтинг.
 * Базові поля (назва, logo, areaServed, sameAs) беруться з defaultSchema.
 */
export default function OrganizationSchema({ services }: OrganizationSchemaProps) {
  const ratings = schemaReviews
    .map((review) => review.rating)
    .filter((rating): rating is number => typeof rating === "number");
  const ratingValue = ratings.length
    ? (ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(1)
    : null;

  const serviceList = (services || []).filter((s) => s?.slug && s?.title);

  // Базові вузли (#website і #organization: назва, logo, areaServed, sameAs)
  // з defaultSchema. SchemaJson прибирає ці типи з файлів Sanity, тож тут
  // вони виводяться один раз для всього сайту.
  const baseGraph = (defaultSchema as { "@graph": Record<string, unknown>[] })[
    "@graph"
  ];
  const baseOrganization =
    baseGraph.find((node) => node["@id"] === ORGANIZATION_ID) || {};
  const otherNodes = baseGraph.filter((node) => node["@id"] !== ORGANIZATION_ID);

  const organization: Record<string, unknown> = {
    ...baseOrganization,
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

  const schema = {
    "@context": "https://schema.org",
    "@graph": [...otherNodes, organization],
  };

  return <JsonLd data={schema} />;
}
