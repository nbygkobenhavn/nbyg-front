import FooterNavColumn from "./FooterNavColumn";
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
        <div className="col-span-2 lg:col-span-1 grid grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-y-10 border-t border-white/10 lg:border-0">
            {columns.map((column) => (
                <FooterNavColumn
                    key={column.title}
                    title={column.title}
                    links={column.links}
                />
            ))}
        </div>
    );
}
