import JsonLd from "./JsonLd";
import { ORGANIZATION_ID } from "@/utils/schema/constants";

/**
 * Глобальний AggregateRating для організації (задача SEO №8a).
 *
 * Це вузол-збагачення: він посилається за @id на сутність #organization,
 * визначену в defaultSchema/Sanity, і додає до неї рейтинг. @type має
 * збігатися з типом основної сутності, інакше Google бачить дві різні
 * сутності з одним @id.
 */
const schema = {
  "@context": "https://schema.org",
  "@type": ["GeneralContractor", "RoofingContractor"],
  "@id": ORGANIZATION_ID,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "8",
    bestRating: "5",
  },
};

export default function OrganizationRatingSchema() {
  return <JsonLd data={schema} />;
}
