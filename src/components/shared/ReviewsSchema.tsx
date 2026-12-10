import JsonLd from "./JsonLd";
import { ORGANIZATION_ID } from "@/utils/schema/constants";
import { schemaReviews } from "@/components/homePage/reviews/schemaReviews";

/** Відгуки з головної (без борнхольмських) як Review сутності #organization. */
export default function ReviewsSchema() {
  const reviews = schemaReviews;
  if (!reviews.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "RoofingContractor"],
    "@id": ORGANIZATION_ID,
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewBody: r.text.replace(/\s+/g, " ").trim(),
      ...(typeof r.rating === "number" && {
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(r.rating),
          bestRating: "5",
          worstRating: "1",
        },
      }),
    })),
  };

  return <JsonLd data={schema} />;
}
