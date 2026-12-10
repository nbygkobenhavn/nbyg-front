import { Metadata } from "next";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs";
import PrivatlivspolitikSection from "@/components/privatlivspolitikPage/PrivatlivspolitikSection";
import { getDefaultMetadata } from "@/utils/getDefaultMetadata";

const TITLE = "Privatlivspolitik | Nbyg København";
const DESCRIPTION =
    "Sådan behandler Nbyg dine personoplysninger, når du kontakter os eller beder om et tilbud: formål, opbevaring og dine rettigheder.";

export function generateMetadata(): Metadata {
    const base = getDefaultMetadata("/privatlivspolitik");
    return {
        ...base,
        title: TITLE,
        description: DESCRIPTION,
        openGraph: { ...base.openGraph, title: TITLE, description: DESCRIPTION },
    };
}

export default function PrivatlivspolitikPage() {
    const crumbs = [
        { label: "Hjem", href: "/" },
        { label: "Privatlivspolitik", href: "/privatlivspolitik" },
    ];

    return (
        <>
            <Breadcrumbs crumbs={crumbs} className="pt-[92px] lg:pt-[139px]" />
            <PrivatlivspolitikSection />
        </>
    );
}
