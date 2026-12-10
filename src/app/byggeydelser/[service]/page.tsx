import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import HeroSection from "@/components/shared/sections/heroSection/HeroSection";
import CtaSection from "@/components/shared/sections/ctaSection/CtaSection";
import TableSection from "@/components/shared/sections/tableSection/TableSection";
import MaterialSliderSection from "@/components/shared/sections/materialSliderSection/MaterialSliderSection";
import GallerySection from "@/components/shared/sections/gallerySection/GallerySection";
import BeforeAfterSection from "@/components/shared/sections/beforeAfterSection/BeforeAfterSection";
import ImageTextButtonSection from "@/components/shared/sections/imageTextButtonSection/ImageTextButtonSection";
import FaqSection from "@/components/shared/sections/faqSection/FaqSection";
import TableWithImageSection from "@/components/shared/sections/tableWithImageSection/TableWithImageSection";
import TextRevealCardsSliderSection from "@/components/shared/sections/textRevealCardsSliderSection/TextRevealCardsSliderSection";
import RoofTypesSection from "@/components/shared/sections/roofTypesSection/RoofTypesSection";
import LargeTableSection from "@/components/shared/sections/largeTableSection/LargeTableSection";
import Container from "@/components/shared/container/Container";
import { ALL_BLOG_POSTS_QUERY, PAGE_BY_SLUG_QUERY } from "@/lib/queries";
import type { BlogPostPreview } from "@/types/blogPost";
import ServiceGuides from "@/components/shared/siloGuides/ServiceGuides";
import { hasPostsForServicePath } from "@/utils/blogSilo";
import { fetchSanityData } from "@/utils/fetchSanityData";
import type { PageSection, SanityPage } from "@/types/page";
import Loader from "@/components/shared/loader/Loader";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs";
import { Metadata } from "next";
import { getDynamicPageMetadata } from "@/utils/getDynamicPageMetadata";
import { SchemaJson } from "@/components/shared/SchemaJson";
import WebPageSchema from "@/components/shared/WebPageSchema";
import ServiceSchema from "@/components/shared/ServiceSchema";
import { getDynamicPageSchemaJson } from "@/utils/getDynamicPageSchemaJson";
import { getCanonicalUrl } from "@/utils/getCanonicalUrl";
import { OFF_GEO_SERVICE_SLUGS } from "@/utils/blogSilo";

interface ServicePageProps {
  params: Promise<{ service: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { service } = await params;

  const metadata = await getDynamicPageMetadata({
    query: PAGE_BY_SLUG_QUERY,
    queryParams: {
      slug: service,
      parentSlug: "",
    },
    path: `/byggeydelser/${service}`,
  });

  return OFF_GEO_SERVICE_SLUGS.includes(service)
    ? { ...metadata, robots: { index: false, follow: true } }
    : metadata;
}

const sectionComponentMap: Partial<
  Record<PageSection["_type"], ComponentType<PageSection>>
> = {
  heroSection: HeroSection as ComponentType<PageSection>,
  ctaSection: CtaSection as ComponentType<PageSection>,
  tableSection: TableSection as ComponentType<PageSection>,
  materialSliderSection: MaterialSliderSection as ComponentType<PageSection>,
  gallerySection: GallerySection as ComponentType<PageSection>,
  beforeAfterSection: BeforeAfterSection as ComponentType<PageSection>,
  imageTextButtonSection: ImageTextButtonSection as ComponentType<PageSection>,
  faqSection: FaqSection as ComponentType<PageSection>,
  tableWithImageSection: TableWithImageSection as ComponentType<PageSection>,
  textReavealCardsSliderSection:
    TextRevealCardsSliderSection as ComponentType<PageSection>,
  roofTypesSection: RoofTypesSection as ComponentType<PageSection>,
  largeTableSection: LargeTableSection as ComponentType<PageSection>,
};

export default async function ServicePage({ params }: ServicePageProps) {
  const { service } = await params;

  const currentService = await fetchSanityData<SanityPage>(PAGE_BY_SLUG_QUERY, {
    slug: service,
    parentSlug: "",
  });

  if (!currentService) {
    notFound();
  }

  const { title, slug } = currentService;

  const schemaJson = await getDynamicPageSchemaJson(PAGE_BY_SLUG_QUERY, {
    slug: service,
    parentSlug: "",
  });

  const crumbs = [
    { label: "Hjem", href: "/" },
    {
      label: "Byggeydelser",
      href: "/byggeydelser",
    },
    {
      label: title,
      href: `/byggeydelser/${slug}`,
    },
  ];

  const servicePath = `/byggeydelser/${slug}`;
  const blogPosts = await fetchSanityData<BlogPostPreview[]>(ALL_BLOG_POSTS_QUERY);
  const guides = (
    <ServiceGuides
      key="service-guides"
      servicePath={servicePath}
      serviceTitle={title}
      posts={blogPosts}
    />
  );
  const sections = currentService.sections || [];
  const faqIndex = sections.findIndex((s) => s._type === "faqSection");
  const guidesBeforeIndex =
    hasPostsForServicePath(servicePath, blogPosts) && faqIndex >= 0
      ? faqIndex
      : -1;

  return (
    <>
      <SchemaJson schemaJson={schemaJson} />
      <ServiceSchema
        title={title}
        description={currentService.seo?.metaDescription || undefined}
        url={getCanonicalUrl(`/byggeydelser/${slug}`)}
      />
      {currentService._createdAt && (
        <WebPageSchema
          title={title}
          url={getCanonicalUrl(`/byggeydelser/${slug}`)}
          datePublished={currentService._createdAt}
          dateModified={currentService._updatedAt}
          mainEntityId={`${getCanonicalUrl(`/byggeydelser/${slug}`)}#service`}
        />
      )}
      <Suspense fallback={<Loader />}>
        {sections.map((section, index) => {
          const { _type } = section;

          const SectionComponent = sectionComponentMap[_type];
          if (!SectionComponent) return null;

          const key =
            (section as { _key?: string })._key ??
            `${service}-${section._type}-${index}`;

          const element =
            _type === "faqSection" ? (
              <Container key={key}>
                <SectionComponent {...section} uniqueKey={key} />
              </Container>
            ) : (
              <SectionComponent key={key} {...section} uniqueKey={key} />
            );

          // Якщо це heroSection — додаємо Breadcrumbs після нього
          if (_type === "heroSection") {
            return (
              <div key={key}>
                {element}
                <Breadcrumbs crumbs={crumbs} />
              </div>
            );
          }

          return index === guidesBeforeIndex ? [guides, element] : element;
        })}
        {guidesBeforeIndex < 0 && guides}
      </Suspense>
    </>
  );
}
