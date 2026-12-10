import { notFound } from "next/navigation";
import Hero from "@/components/articlePage/hero/Hero";
import { BLOG_POST_BY_SLUG_QUERY, ALL_BLOG_POSTS_QUERY } from "@/lib/queries";
import { BlogPost, BlogPostPreview } from "@/types/blogPost";
import { fetchSanityData } from "@/utils/fetchSanityData";
import FaqSection from "@/components/shared/sections/faqSection/FaqSection";
import ContentSection from "@/components/articlePage/contentSection/ContentSection";
import Container from "@/components/shared/container/Container";
import { Suspense } from "react";
import Loader from "@/components/shared/loader/Loader";
import RecommendedPostsMobile from "@/components/articlePage/recommendedPosts/RecommendedPostsMobile";
import RecommendedPostsDesktop from "@/components/articlePage/recommendedPosts/RecommendedPostsDesktop";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs";
import { Metadata } from "next";
import { getDefaultMetadata } from "@/utils/getDefaultMetadata";
import { getMetadataFromSanity } from "@/utils/getMetadataFromSanity";
import { urlFor } from "@/lib/sanity/image";
import ArticleMeta, {
  BLOG_AUTHOR_NAME,
  getReadingMinutes,
} from "@/components/articlePage/articleMeta/ArticleMeta";
import { SchemaJson } from "@/components/shared/SchemaJson";
import ArticleSchema from "@/components/shared/ArticleSchema";
import { getDynamicPageSchemaJson } from "@/utils/getDynamicPageSchemaJson";
import { getCanonicalUrl } from "@/utils/getCanonicalUrl";
import TableOfContents from "@/components/articlePage/tableOfContents/TableOfContents";
import { getBlogH2Headings } from "@/utils/blogHeadings";

interface ArticlePageProps {
  params: Promise<{ article: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { article } = await params;
  const path = `/blog/${article}`;

  const post = await fetchSanityData<BlogPost>(BLOG_POST_BY_SLUG_QUERY, {
    slug: article,
  });
  if (!post) return getDefaultMetadata(path);

  const base = getMetadataFromSanity({
    seo: post.seo,
    path,
    defaultTitle: post.heroTitle,
    defaultDescription: post.heroDescription,
  });

  // og:image: egen OG-billede fra Sanity, ellers artiklens hero-billede.
  const hasOgImage = Boolean(post.seo?.opengraphImage?.asset?._ref);
  const heroOg = post.heroDesktopImage?.asset
    ? urlFor(post.heroDesktopImage).width(1200).height(630).fit("crop").url()
    : undefined;
  const ogImages =
    !hasOgImage && heroOg
      ? [
          {
            url: heroOg,
            width: 1200,
            height: 630,
            alt: post.heroDesktopImage?.alt || post.heroTitle,
          },
        ]
      : base.openGraph?.images;

  return {
    ...base,
    authors: [{ name: BLOG_AUTHOR_NAME, url: "/om-os" }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      images: ogImages,
      publishedTime: post._createdAt,
      modifiedTime: post._updatedAt,
      authors: [BLOG_AUTHOR_NAME],
      section: "Blog",
    },
    twitter: {
      ...base.twitter,
      images: !hasOgImage && heroOg ? [heroOg] : base.twitter?.images,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { article } = await params;

  const currentArticle = await fetchSanityData<BlogPost>(
    BLOG_POST_BY_SLUG_QUERY,
    {
      slug: article,
    }
  );

  const blogPosts =
    await fetchSanityData<BlogPostPreview[]>(ALL_BLOG_POSTS_QUERY);

  if (!currentArticle) {
    notFound();
  }

  const { heroTitle, slug } = currentArticle;
  const headings = getBlogH2Headings(currentArticle.content);

  const schemaJson = await getDynamicPageSchemaJson(BLOG_POST_BY_SLUG_QUERY, {
    slug: article,
  });

  const crumbs = [
    { label: "Hjem", href: "/" },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: heroTitle,
      href: `/blog/${slug}`,
    },
  ];

  return (
    <>
      <SchemaJson
        schemaJson={schemaJson}
        extraGeneratedTypes={["Article", "BlogPosting"]}
      />
      {currentArticle._createdAt && (
        <ArticleSchema
          headline={heroTitle}
          description={
            currentArticle.seo?.metaDescription || currentArticle.heroDescription
          }
          url={getCanonicalUrl(`/blog/${slug}`)}
          datePublished={currentArticle._createdAt}
          dateModified={currentArticle._updatedAt}
          imageUrl={currentArticle.heroImageUrl ?? undefined}
          timeRequired={`PT${getReadingMinutes(currentArticle.content)}M`}
        />
      )}
      <Suspense fallback={<Loader />}>
        <Hero article={currentArticle} />
        <Breadcrumbs crumbs={crumbs} />
        <Container className="lg:flex gap-8">
          <div className="min-w-0 flex-1">
            <ArticleMeta
              publishedAt={currentArticle._createdAt}
              updatedAt={currentArticle._updatedAt}
              content={currentArticle.content}
            />
            <TableOfContents headings={headings} />
            {currentArticle.content && (
              <ContentSection article={currentArticle} headings={headings} />
            )}
            {currentArticle.faq && (
              <FaqSection
                {...currentArticle.faq}
                uniqueKey={`blog-${currentArticle.slug}-faq`}
              />
            )}
          </div>
          <div className="hidden lg:block w-80 shrink-0">
            <RecommendedPostsDesktop
              posts={blogPosts}
              uniqueKey={`blog-${currentArticle.slug}-recommended-posts-mobile`}
            />
          </div>
        </Container>
        <div className="lg:hidden">
          <RecommendedPostsMobile
            posts={blogPosts}
            uniqueKey={`blog-${currentArticle.slug}-recommended-posts-mobile`}
          />
        </div>
      </Suspense>
    </>
  );
}
