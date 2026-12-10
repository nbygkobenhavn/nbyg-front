import type { PortableTextComponents } from "@portabletext/react";
import SectionTitle from "@/components/shared/titles/SectionTitle";
import { SanityImage } from "@/components/shared/SanityImage";
import { urlFor } from "@/lib/sanity/image";
import Link from "next/link";
import type {
  BlogPostContentGallerySection,
  BlogPostContentImage,
  BlogPostContentTable,
  BlogPostLinkMarkDef,
} from "@/types/blogPost";
import type { SanityImage as SanityImageType } from "@/types/page";
import GallerySlider from "@/components/shared/sections/gallerySection/GallerySlider";
import React from "react";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";
import type { BlogImageGrid } from "@/utils/groupBlogImages";

function BlogContentLink({
  value,
  children,
}: {
  value?: BlogPostLinkMarkDef;
  children: React.ReactNode;
}) {
  const href = value?.href;
  // Посилання на видалену/неопубліковану сторінку: показуємо просто текст
  if (!href) return <>{children}</>;

  const isExternal = /^https?:\/\//i.test(href);
  const blank = value?.blank || false;
  const rel = blank || isExternal ? "noopener noreferrer" : undefined;
  const target = blank ? "_blank" : undefined;

  if (value?.style === "button") {
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className="not-prose group my-2 inline-flex items-center justify-center gap-3 min-w-[260px] h-14 px-9 rounded-full bg-white text-black text-[15px] font-medium leading-[143%] no-underline button-shadow-white transition duration-300 active:scale-[98%] xl:hover:bg-beige"
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="transition-transform duration-300 xl:group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className="text-beige underline decoration-beige/50 underline-offset-4 decoration-1 transition-colors duration-300 xl:hover:text-white xl:hover:decoration-white"
    >
      {children}
    </Link>
  );
}

const BLOG_CONTENT_IMAGE_SIZES =
  "(max-width: 1024px) 100vw, min(896px, calc(100vw - 8rem))";

function blogContentImageUrl(image: BlogPostContentImage) {
  return urlFor(image).width(1920).fit("max").auto("format").url();
}

export const getBlogPortableTextComponents = (
  slug: string,
  headingIds: Record<string, string> = {}
): Partial<PortableTextComponents> => ({
  block: {
    // Звичайний параграф <p>
    normal: ({ children, value }) => {
      const key = `${slug}-${value?._key || `p-${Math.random()}`}`;
      return (
        <motion.p
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 10, delay: 0.1 })}
          className="not-last:mb-4 leading-[150%]"
        >
          {children}
        </motion.p>
      );
    },
    h2: ({ children, value }) => {
      const key = `${slug}-${value?._key || `h2-${Math.random()}`}`;
      // Витягуємо текст з children для SectionTitle
      const getTextFromChildren = (node: React.ReactNode): string => {
        if (typeof node === "string") return node;
        if (typeof node === "number") return String(node);
        if (Array.isArray(node)) {
          return node.map(getTextFromChildren).join("");
        }
        if (React.isValidElement(node)) {
          const props = node.props as { children?: React.ReactNode };
          if (props?.children) {
            return getTextFromChildren(props.children);
          }
        }
        return "";
      };
      const titleText = getTextFromChildren(children) || "";

      return (
        <SectionTitle
          key={key}
          uniqueKey={key}
          id={value?._key ? headingIds[value._key] : undefined}
          className="not-last:mb-8 not-first:mt-20 text-[24px] lg:text-[32px] font-light leading-[120%]"
        >
          {titleText}
        </SectionTitle>
      );
    },
    h3: ({ children, value }) => {
      const key = `${slug}-${value?._key || `h3-${Math.random()}`}`;
      return (
        <motion.h3
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 10, delay: 0.2 })}
          className="not-last:mb-8 not-first:mt-14 font-find-sans-pro text-[18px] lg:text-[24px] font-light leading-[120%] uppercase"
        >
          {children}
        </motion.h3>
      );
    },
    h4: ({ children, value }) => {
      const key = `${slug}-${value?._key || `h4-${Math.random()}`}`;
      return (
        <motion.h4
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 10, delay: 0.15 })}
          className="not-last:mb-4 not-first:mt-4 text-[14px] lg:text-[16px] font-medium leading-[150%]"
        >
          {children}
        </motion.h4>
      );
    },
  },
  list: {
    bullet: ({ children, value }) => {
      const key = `${slug}-${value?._key || `ul-${Math.random()}`}`;
      return (
        <motion.ul
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 10, delay: 0.2 })}
          className="space-y-2 not-last:mb-4 leading-[150%]"
          style={{ listStyle: "disc", paddingLeft: "1.5rem" }}
        >
          {children}
        </motion.ul>
      );
    },
    number: ({ children, value }) => {
      const key = `${slug}-${value?._key || `ol-${Math.random()}`}`;
      return (
        <motion.ol
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 10, delay: 0.2 })}
          className="space-y-2 not-last:mb-4 leading-[150%]"
          style={{ listStyle: "decimal", paddingLeft: "1.5rem" }}
        >
          {children}
        </motion.ol>
      );
    },
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => (
      <li className="not-last:mb-5 lg:not-last:mb-9">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <BlogContentLink value={value}>{children}</BlogContentLink>
    ),
    internalLink: ({ value, children }) => (
      <BlogContentLink value={value}>{children}</BlogContentLink>
    ),
  },
  types: {
    image: ({ value }: { value: BlogPostContentImage }) => {
      const imageUrl = blogContentImageUrl(value);
      const alt = value?.alt ?? "";
      const key = `${slug}-${value?._key || `image-${Math.random()}`}`;
      const w = value.dimensions?.width ?? 1200;
      const h = value.dimensions?.height ?? 800;

      return (
        <motion.figure
          key={key}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 20, delay: 0.2 })}
          className={`m-0 my-8 min-w-0 overflow-hidden rounded-[12px] ${
            h > w ? "mx-auto w-full max-w-[480px]" : "w-full max-w-[860px]"
          }`}
        >
          <SanityImage
            src={imageUrl}
            alt={alt}
            width={w}
            height={h}
            sizes={BLOG_CONTENT_IMAGE_SIZES}
            className={`block w-full object-cover ${
              h > w ? "aspect-[4/5]" : "aspect-[16/10]"
            }`}
          />
        </motion.figure>
      );
    },
    imageGrid: ({ value }: { value: BlogImageGrid }) => {
      const images = value?.images ?? [];
      const cols =
        images.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
      return (
        <motion.div
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 20, delay: 0.2 })}
          className={`not-prose my-8 grid grid-cols-1 gap-3 lg:gap-4 ${cols}`}
        >
          {images.map((img) => (
            <figure
              key={img._key}
              className="m-0 overflow-hidden rounded-[12px]"
            >
              <SanityImage
                src={urlFor(img).width(1000).height(1000).fit("crop").auto("format").url()}
                alt={img.alt ?? ""}
                width={1000}
                height={1000}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="block aspect-square w-full object-cover"
              />
            </figure>
          ))}
        </motion.div>
      );
    },
    gallerySection: ({
      value,
    }: {
      value: BlogPostContentGallerySection;
    }) => {
      const items = value?.items ?? [];
      const sliderItems = items
        .filter((item) => item.image?.asset)
        .map((item) => ({
          _key: item._key,
          image: item.image as SanityImageType,
        }));

      if (sliderItems.length === 0) return null;

      const uniqueKey = `blog-${slug}-${value?._key ?? "gallery"}`;

      return (
        <div className="relative z-20 my-4 w-full min-w-0 max-w-full overflow-visible not-prose">
          <GallerySlider items={sliderItems} uniqueKey={uniqueKey} />
        </div>
      );
    },
    table: ({ value }: { value: BlogPostContentTable }) => {
      const rows = value?.rows || [];
      if (rows.length === 0) return null;

      // Перший рядок - заголовки
      const headerRow = rows[0];
      const dataRows = rows.slice(1);
      const headerCells = headerRow?.cells || [];
      const columnCount = headerCells.length;

      const tableKey = `${slug}-${value?._key || `table-${Math.random()}`}`;

      return (
        <motion.div
          key={tableKey}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInAnimation({ scale: 0.95, y: 20, delay: 0.2 })}
          className="w-full my-8 overflow-x-auto"
        >
          <table
            className="w-full border-collapse"
            style={{ borderSpacing: 0, tableLayout: "fixed" }}
          >
            <colgroup>
              {Array.from({ length: columnCount }).map((_, index) => (
                <col key={index} style={{ width: `${100 / columnCount}%` }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {headerCells.map((cell, index) => {
                  const isLastColumn = index === headerCells.length - 1;
                  return (
                    <th
                      key={index}
                      className="text-[12px] lg:text-[16px] font-medium text-center align-middle p-5"
                      style={{
                        boxSizing: "border-box",
                        borderRight: isLastColumn
                          ? "none"
                          : "0.5px solid rgba(255, 255, 255, 0.1)",
                        borderBottom: "0.5px solid rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      {cell || ""}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row, rowIndex) => {
                const isLastRow = rowIndex === dataRows.length - 1;
                return (
                  <tr key={rowIndex}>
                    {(row?.cells || []).map((cell, cellIndex) => {
                      const isLastColumn = cellIndex === columnCount - 1;
                      return (
                        <td
                          key={cellIndex}
                          className="text-[12px] lg:text-[16px] font-light text-center align-middle p-5"
                          style={{
                            boxSizing: "border-box",
                            borderRight: isLastColumn
                              ? "none"
                              : "0.5px solid rgba(255, 255, 255, 0.1)",
                            borderBottom: isLastRow
                              ? "none"
                              : "0.5px solid rgba(255, 255, 255, 0.1)",
                          }}
                        >
                          {cell || ""}
                        </td>
                      );
                    })}
                    {/* Заповнюємо порожні комірки, якщо їх не вистачає */}
                    {Array.from({
                      length: columnCount - (row?.cells?.length || 0),
                    }).map((_, index) => {
                      const actualIndex = (row?.cells?.length || 0) + index;
                      const isLastColumn = actualIndex === columnCount - 1;
                      return (
                        <td
                          key={`empty-${index}`}
                          className="text-[12px] lg:text-[16px] font-light text-center align-middle py-2 px-3"
                          style={{
                            borderRight: isLastColumn
                              ? "none"
                              : "0.5px solid rgba(255, 255, 255, 0.1)",
                            borderBottom: isLastRow
                              ? "none"
                              : "0.5px solid rgba(255, 255, 255, 0.1)",
                          }}
                        ></td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      );
    },
  },
});
