import "server-only";
import { client } from "@/lib/sanityClient";

/**
 * Дані з Sanity тягнуться лише на сервері.
 * Публічний проксі /api/sanity видалено: він виконував довільні GROQ-запити від будь-кого.
 */
export const fetchSanityData = async <T = unknown>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T> => {
  try {
    return await client.fetch<T>(query, params);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    throw new Error("Failed to fetch Sanity data");
  }
};
