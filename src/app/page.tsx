import Hero from "@/components/homePage/hero/Hero";
import WhyUs from "@/components/homePage/whyUs/WhyUs";
import BottomCTA from "@/components/homePage/bottomCTA/BottomCTA";
import FaqSection from "@/components/shared/sections/faqSection/FaqSection";
import { faq } from "@/components/homePage/faq/Faq";
import { services } from "@/components/homePage/services/services";
import TextRevealCardsSliderSection from "@/components/shared/sections/textRevealCardsSliderSection/TextRevealCardsSliderSection";
import AboutUs from "@/components/homePage/aboutUs/AboutUs";
import BeforeAfterSection from "@/components/shared/sections/beforeAfterSection/BeforeAfterSection";
import { BEFORE_AFTER_IMAGES } from "@/components/homePage/beforeAfter/beforeAfter";
import Reviews from "@/components/homePage/reviews/Reviews";
import Gallery from "@/components/homePage/gallery/Gallery";
import Container from "@/components/shared/container/Container";
import { SchemaJson } from "@/components/shared/SchemaJson";
import ReviewsSchema from "@/components/shared/ReviewsSchema";
import { getPageMetadata } from "@/utils/getPageMetadata";
import { getPageSchemaJson } from "@/utils/getPageSchemaJson";
import { HOME_BEFORE_AFTER_QUERY, HOME_PAGE_QUERY } from "@/lib/queries";
import { fetchSanityData } from "@/utils/fetchSanityData";
import type { SanityImage } from "@/types/page";
import { Metadata } from "next";
import ConstructionServices from "@/components/homePage/constructionServices/ConstructionServices";
// Блок "Renovering af sommerhus på Bornholm" тимчасово прихований (задача SEO №2)
// import Renovation from "@/components/homePage/renovation/Renovation";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata({
    query: HOME_PAGE_QUERY,
    path: "/",
  });
}

// Order of the homepage before/after projects (service pages that have real full-size pairs in Sanity)
const HOME_BEFORE_AFTER_SLUGS = [
  "renovering-af-badeverelse",
  "tegltag",
  "staltage",
  "eternittag",
];

type BeforeAfterPair = {
  _key?: string;
  beforeImage: SanityImage;
  afterImage: SanityImage;
};

async function getHomeBeforeAfter() {
  try {
    const rows = await fetchSanityData<
      { slug: string; item: BeforeAfterPair | null }[]
    >(HOME_BEFORE_AFTER_QUERY, { slugs: HOME_BEFORE_AFTER_SLUGS });
    const pairs = HOME_BEFORE_AFTER_SLUGS.map(
      (slug) => rows?.find((r) => r.slug === slug)?.item
    ).filter(
      (p): p is BeforeAfterPair =>
        Boolean(p?.beforeImage?.asset && p?.afterImage?.asset)
    );
    return pairs.length >= 2 ? pairs : BEFORE_AFTER_IMAGES;
  } catch {
    return BEFORE_AFTER_IMAGES;
  }
}

export default async function Home() {
  const [schemaJson, beforeAfterItems] = await Promise.all([
    getPageSchemaJson(HOME_PAGE_QUERY),
    getHomeBeforeAfter(),
  ]);

  return (
    <>
      <SchemaJson schemaJson={schemaJson} />
      <ReviewsSchema />
      <Hero />
      <AboutUs />
      <TextRevealCardsSliderSection
        _type="textReavealCardsSliderSection"
        type="textReavealCardsSliderSection"
        title={`Vores\ntjenester`}
        cards={services}
        linkButtonText="Gå til servicesiden"
        linkButtonLink="/byggeydelser"
      />
      <BeforeAfterSection
        _type="beforeAfterSection"
        type="beforeAfterSection"
        items={beforeAfterItems}
        uniqueKey="home-before-after"
      />
      <WhyUs />
      <Gallery />
      <BottomCTA />
      <Container>
        <FaqSection
          _type="faqSection"
          type="faqSection"
          description="Har du nogen spørgsmål?"
          items={faq}
          uniqueKey="home-faq"
        />
      </Container>
      <Reviews />
      <ConstructionServices />
      {/* Блок "Renovering af sommerhus på Bornholm" тимчасово прихований (задача SEO №2) */}
      {/* <Renovation /> */}
    </>
  );
}
