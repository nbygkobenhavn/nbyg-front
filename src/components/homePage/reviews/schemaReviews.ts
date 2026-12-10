import { reviewsData } from "./reviewsData";

/**
 * Відгуки для JSON-LD сутності #organization (копенгагенська компанія).
 * Відгуки з Борнхольму (Rønne, "N-Byg Bornholm") лишаються видимими на сторінці,
 * але в структуровані дані не йдуть: вони прив'язували б копенгагенську сутність
 * до іншого регіону. Рейтинг рахується з тих самих відгуків, що й Review.
 */
const OFF_GEO = /bornholm|rønne|nexø|gudhjem|allinge|svaneke|aakirkeby|klemensker/i;

export const schemaReviews = reviewsData.filter(
  (review) =>
    review.text &&
    review.name &&
    typeof review.rating === "number" &&
    !OFF_GEO.test(review.text)
);
