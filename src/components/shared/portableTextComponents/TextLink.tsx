import Link from "next/link";
import type { ReactNode } from "react";

interface TextLinkProps {
  value?: { href?: string | null; blank?: boolean };
  children: ReactNode;
}

/** Посилання прямо в тексті (annotation «Посилання в тексті» з Sanity). */
export default function TextLink({ value, children }: TextLinkProps) {
  const href = value?.href?.trim();
  if (!href) return <>{children}</>;

  const blank = Boolean(value?.blank);
  const isExternal = /^https?:\/\//i.test(href) && !href.includes("xn--nbygkbenhavn-zjb.dk");
  const className =
    "underline underline-offset-4 decoration-1 decoration-white/50 transition-colors duration-300 xl:hover:decoration-white";

  if (isExternal) {
    return (
      <a
        href={href}
        target={blank ? "_blank" : undefined}
        rel={blank ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      target={blank ? "_blank" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}
