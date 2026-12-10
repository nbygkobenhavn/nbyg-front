import JsonLd from "./JsonLd";
import defaultSchema from "@/data/defaultSchema.json";
import { ORGANIZATION_ID } from "@/utils/schema/constants";

type SchemaNode = Record<string, unknown>;

const AGGREGATE_RATING = {
  "@type": "AggregateRating",
  ratingValue: "5.0",
  reviewCount: "8",
  bestRating: "5",
};

/**
 * Глобальні сутності сайту (#website і #organization з рейтингом) на КОЖНІЙ
 * сторінці. Раніше повний вузол компанії був лише в defaultSchema, яка не
 * виводилась на сторінках із власним schema-файлом із Sanity, і Article/Service
 * посилались на #organization, якого на сторінці не було.
 * Ці типи SchemaJson прибирає з файлів Sanity, щоб не було дублів.
 */
const graph = ((defaultSchema as SchemaNode)["@graph"] as SchemaNode[]).map(
  (node) =>
    node["@id"] === ORGANIZATION_ID
      ? { ...node, aggregateRating: AGGREGATE_RATING }
      : node
);

const schema = { "@context": "https://schema.org", "@graph": graph };

export default function OrganizationRatingSchema() {
  return <JsonLd data={schema} />;
}
