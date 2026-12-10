export const revalidate = 86400; // 24 h fallback; content updates come from the Sanity webhook (/api/revalidate)

import "./globals.css";
import { getDefaultMetadata } from "@/utils/getDefaultMetadata";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/shared/header/Header";
import Footer from "@/components/shared/footer/Footer";
import { fetchSanityData } from "@/utils/fetchSanityData";
import { ALL_DYNAMIC_PAGES_QUERY } from "@/lib/queries";
import { DynamicPage } from "@/types/dynamicPage";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import OrganizationSchema from "@/components/shared/OrganizationSchema";
import PwaInstall from "@/components/shared/pwa/PwaInstall";
import type { Metadata, Viewport } from "next";

const geistSans = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const findSans = localFont({
  src: [
    {
      path: "../../public/fonts/find-sans-pro-light.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-find-sans-pro",
  display: "swap",
  preload: true,
  fallback: ["Arial", "sans-serif"],
});

const GTM_ID = "GTM-M73H8QJZ";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...getDefaultMetadata("/"),
    applicationName: "Nbyg København",
    appleWebApp: {
      capable: true,
      title: "Nbyg",
      statusBarStyle: "black-translucent",
    },
    formatDetection: { telephone: true },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dynamicPagesList = await fetchSanityData<DynamicPage[]>(
    ALL_DYNAMIC_PAGES_QUERY
  );

  return (
    <html lang="da" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Must run before first paint: enables the reveal-animation start state (see revealHidden) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <GoogleTagManager gtmId={GTM_ID} />
        <Script
          id="cookieyes"
          strategy="afterInteractive"
          src="https://cdn-cookieyes.com/client_data/17e4795a8aff15e288f360abc85aef25/script.js"
        />
        <OrganizationSchema services={dynamicPagesList} />
        {/* Без JS анімовані блоки лишались з opacity:0 — показуємо їх одразу */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>[style*="opacity:0"]{opacity:1!important;transform:none!important}</style>',
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${findSans.variable} flex min-h-screen flex-col antialiased text-[14px] lg:text-[16px] font-light 
        leading-[143%] lg:leading-[125%] overflow-hidden`}
      >
        <Header dynamicPagesList={dynamicPagesList} />
        <main className="flex-1">{children}</main>
        <Footer dynamicPagesList={dynamicPagesList} />
        <PwaInstall />
      </body>
    </html>
  );
}
