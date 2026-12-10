import JsonLd from "./JsonLd";
import { ORGANIZATION_ID } from "@/utils/schema/constants";
import { reviewsData } from "@/components/homePage/reviews/reviewsData";

/** Відгуки, які видно на головній, як Review сутності #organization. */
export default function ReviewsSchema() {
  const reviews = reviewsData.filter((r) => r.text && r.name);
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
