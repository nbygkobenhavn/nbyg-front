import type { BlogHeading } from "@/utils/blogHeadings";

interface TableOfContentsProps {
  headings: BlogHeading[];
}

/**
 * Зміст статті («Indhold i artiklen») з якорями на H2.
 * Звичайний <details> у серверному HTML: працює без JS і видно краулерам.
 */
export default function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length < 3) return null;

  return (
    <nav aria-label="Indhold i artiklen" className="pt-25 lg:pt-20">
      <details className="group rounded-[16px] border border-white/20 px-6 py-5">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] lg:text-[20px] font-light uppercase [&::-webkit-details-marker]:hidden">
          Indhold i artiklen
          <span
            aria-hidden="true"
            className="ml-4 transition-transform duration-300 group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <ol className="mt-5 list-decimal space-y-2 pl-6 leading-[150%]">
          {headings.map((heading) => (
            <li key={heading.key}>
              <a
                href={`#${heading.id}`}
                className="underline-offset-4 hover:underline"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
