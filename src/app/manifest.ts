import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Nbyg København – Tagfirma & tømrer",
    short_name: "Nbyg",
    description:
      "Tag, terrasser og renovering i København. Se priser, projekter og få et gratis tilbud fra Nbyg.",
    lang: "da",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: "#000000",
    theme_color: "#000000",
    categories: ["business", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Kontakt os", short_name: "Kontakt", url: "/kontakt-os", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Tagprisberegner", short_name: "Tagpris", url: "/tagprisberegner", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Terrasseprisberegner", short_name: "Terrassepris", url: "/terrasseprisberegner", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
