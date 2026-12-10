import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function GET() {
  const headersList = await headers();
  const host = headersList.get("host") || headersList.get("x-forwarded-host");
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

  // Використовуємо SITE_URL з env, якщо він є
  let baseUrl = SITE_URL;

  // Якщо SITE_URL не встановлено, формуємо з host
  if (!baseUrl) {
    if (host) {
      const protocol =
        headersList.get("x-forwarded-proto") ||
        (process.env.NODE_ENV === "production" ? "https" : "http");
      baseUrl = `${protocol}://${host}`;
    } else {
      // Fallback на дефолтний домен
      baseUrl = "https://xn--nbygkbenhavn-zjb.dk";
    }
  }

  // Нормалізуємо - прибираємо trailing slash
  baseUrl = baseUrl.replace(/\/+$/, "");

  // AI-пошуковики й асистенти дозволені явно (окрема група для кожного бота
  // перекриває "*", тому Disallow: /api/ повторюється). Опис сайту для LLM: /llms.txt
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
    "CCBot",
  ];

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

${aiBots.map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /api/`).join("\n\n")}

# LLM-oversigt: ${baseUrl}/llms.txt
Sitemap: ${baseUrl}/sitemap.xml
`;

  return new NextResponse(robotsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}
