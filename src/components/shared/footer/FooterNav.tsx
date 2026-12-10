import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";
import type { DynamicPage } from "@/types/dynamicPage";

const REGIONS_SLUG = "regioner";

interface FooterLink {
    href: string;
    label: string;
}

interface FooterColumn {
    title: string;
    links: FooterLink[];
}

const INFO_LINKS: FooterLink[] = [
    { href: "/tagprisberegner", label: "Pris på nyt tag – beregner" },
    { href: "/terrasseprisberegner", label: "Pris på terrasse – beregner" },
    { href: "/projects", label: "Projekter" },
    { href: "/galleri", label: "Galleri" },
    { href: "/blog", label: "Blog og guides" },
    { href: "/om-os", label: "Om os" },
    { href: "/kontakt-os", label: "Kontakt os" },
];

function buildColumns(pages: DynamicPage[]): FooterColumn[] {
    const services = pages.filter((p) => p.slug && p.slug !== REGIONS_SLUG);
    const regionsPage = pages.find((p) => p.slug === REGIONS_SLUG);

    const columns: FooterColumn[] = [
        {
            title: "Byggeydelser",
            links: [
                ...services.map((p) => ({
                    href: `/byggeydelser/${p.slug}`,
                    label: p.title,
                })),
                { href: "/byggeydelser", label: "Alle byggeydelser" },
            ],
        },
    ];

    if (regionsPage) {
        columns.push({
            title: "Områder i København",
            links: [
                ...(regionsPage.children ?? [])
                    .filter((c) => c.slug)
                    .map((c) => ({
                        href: `/byggeydelser/${REGIONS_SLUG}/${c.slug}`,
                        label: c.title,
                    })),
                {
                    href: `/byggeydelser/${REGIONS_SLUG}`,
                    label: "Alle områder",
                },
            ],
        });
    }

    columns.push({ title: "Priser & info", links: INFO_LINKS });
    return columns;
}

interface FooterNavProps {
    dynamicPagesList?: DynamicPage[] | null;
}

/** Internal links in the footer: services, districts, prices and info. */
export default function FooterNav({ dynamicPagesList }: FooterNavProps) {
    const columns = buildColumns(dynamicPagesList ?? []);

    return (
        <nav
            aria-label="Footer"
            className="w-full grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 py-10 lg:py-12.5 mb-10 lg:mb-12.5 border-y border-white/10"
        >
            {columns.map((column, columnIndex) => (
                <motion.div
                    key={column.title}
                    variants={fadeInAnimation({
                        delay: 0.2 + columnIndex * 0.1,
                        y: 20,
                    })}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className={
                        columnIndex === 0 ? "col-span-2 md:col-span-1" : ""
                    }
                >
                    <p className="font-find-sans-pro text-[14px] lg:text-[16px] uppercase text-beige mb-5">
                        {column.title}
                    </p>
                    <ul className="flex flex-col gap-3">
                        {column.links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-[13px] lg:text-[14px] leading-[140%] text-white/80 transition-colors duration-300 xl:hover:text-white"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </nav>
    );
}
