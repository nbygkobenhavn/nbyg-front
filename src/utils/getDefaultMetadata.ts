import { Metadata } from "next";
import { getCanonicalUrl } from "./getCanonicalUrl";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://xn--nbygkbenhavn-zjb.dk";

export function getDefaultMetadata(path: string = "/"): Metadata {
  const canonicalUrl = getCanonicalUrl(path);

  return {
    metadataBase: new URL(SITE_URL),
    title: "Nbyg – Tagfirma i København | Tagrenovering & Træterrasser",
    description:
      "Tagfirma i København: nyt tag, tagrenovering og træterrasser. Få et gratis og uforpligtende tilbud fra Nbyg i dag.",
    authors: [{ name: "Nbyg København", url: SITE_URL || undefined }],
    creator: "Nbyg København",
    publisher: "Nbyg København",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "da-DK": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    openGraph: {
      title: "Nbyg – Tagfirma i København | Tagrenovering & Træterrasser",
      description:
        "Tagfirma i København: nyt tag, tagrenovering og træterrasser. Få et gratis og uforpligtende tilbud fra Nbyg i dag.",
      images: [
        {
          url: `${SITE_URL}/opengraph-image.jpg`,
          width: 1200,
          height: 630,
          alt: "Nbyg",
        },
      ],
      type: "website",
      locale: "da_DK",
      siteName: "Nbyg København",
    },
  };
}
