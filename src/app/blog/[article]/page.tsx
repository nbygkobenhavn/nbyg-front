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
import { getDynamicPageMetadata } from "@/utils/getDynamicPageMetadata";
import { SchemaJson } from "@/components/shared/SchemaJson";
import ArticleSchema from "@/components/shared/ArticleSchema";
import { getDynamicPageSchemaJson } from "@/utils/getDynamicPageSchemaJson";
import { getCanonicalUrl } from "@/utils/getCanonicalUrl";

interface ArticlePageProps {
  params: Promise<{ article: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { article } = await params;

  return getDynamicPageMetadata({
    query: BLOG_POST_BY_SLUG_QUERY,
    queryParams: {
      slug: article,
    },
    path: `/blog/${article}`,
  });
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
      <SchemaJson schemaJson={schemaJson} />
      {currentArticle._createdAt && (
        <ArticleSchema
          headline={heroTitle}
          description={currentArticle.heroDescription || undefined}
          url={getCanonicalUrl(`/blog/${slug}`)}
          datePublished={currentArticle._createdAt}
          dateModified={currentArticle._updatedAt}
          imageUrl={currentArticle.heroImageUrl ?? undefined}
        />
      )}
      <Suspense fallback={<Loader />}>
        <Hero article={currentArticle} />
        <Breadcrumbs crumbs={crumbs} />
        <Container className="lg:flex gap-8">
          <div className="min-w-0 flex-1">
            {currentArticle.content && (
              <ContentSection article={currentArticle} />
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
