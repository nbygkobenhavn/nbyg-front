import Container from "../container/Container";
import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";
import { twMerge } from "tailwind-merge";
import JsonLd from "../JsonLd";
import { SCHEMA_BASE_URL } from "@/utils/schema/constants";

interface Breadcrumb {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  crumbs: Breadcrumb[];
  className?: string;
}

export default function Breadcrumbs({
  crumbs,
  className = "",
}: BreadcrumbsProps) {
  // BreadcrumbList будується з тих самих крихт, що бачить користувач:
  // правильні назви сторінок замість назв, згенерованих зі slug.
  const schemaCrumbs = crumbs.filter((crumb) => crumb.label && crumb.href);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: schemaCrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href.startsWith("http")
        ? crumb.href
        : `${SCHEMA_BASE_URL}${crumb.href === "/" ? "/" : crumb.href}`,
    })),
  };

  return (
    <Container>
      {schemaCrumbs.length > 1 && <JsonLd data={breadcrumbSchema} />}
      <motion.nav
        initial="hidden"
        whileInView="visible"
        exit="exit"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInAnimation({})}
        aria-label="breadcrumbs"
        className={twMerge(`flex items-center pt-4 lg:pt-10`, className)}
      >
        <ul className="flex items-center flex-wrap">
          {crumbs.map((crumb, index) => (
            <li
              key={crumb.href}
              className={`flex items-center text-[12px] lg:text-[16px] font-light leading-[120%]`}
            >
              {index === crumbs.length - 1 ? (
                <>
                  <span>{crumb.label}</span>
                </>
              ) : (
                <>
                  <Link
                    href={crumb.href}
                    className="outline-none text-shadow-white"
                  >
                    {crumb.label}
                  </Link>
                  <span className="inline-block mx-2 lg:mx-3">/</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </motion.nav>
    </Container>
  );
}
