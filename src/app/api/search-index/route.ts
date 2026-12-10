import { client } from "@/lib/sanityClient";
import { SEARCH_INDEX_QUERY } from "@/components/shared/siteSearch/searchIndex";

// Фіксований запит для пошуку по сайту (замість відкритого /api/sanity-проксі):
// клієнт не може передати власний GROQ.
export const revalidate = 3600;

export async function GET() {
  try {
    const data = await client.fetch(SEARCH_INDEX_QUERY);
    return Response.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return Response.json({ error: "Search index unavailable" }, { status: 502 });
  }
}
