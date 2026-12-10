"use client";

import { useState } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

interface FooterNavColumnProps {
    title: string;
    links: { href: string; label: string }[];
}

/**
 * One footer link column. On mobile it is an accordion so the footer stays
 * short; the links are always in the HTML, so crawlers see them all.
 */
export default function FooterNavColumn({ title, links }: FooterNavColumnProps) {
    const [open, setOpen] = useState(false);
    const id = `footer-nav-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <nav
            aria-label={title}
            className="col-span-2 lg:col-span-1 border-b border-white/10 lg:border-0"
        >
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={id}
                className="flex w-full items-center justify-between py-4 lg:py-0 lg:mb-5 lg:pointer-events-none cursor-pointer text-left"
            >
                <span className="font-find-sans-pro text-[14px] lg:text-[16px] uppercase text-beige">
                    {title}
                </span>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className={twMerge(
                        "size-5 text-white/60 transition-transform duration-300 lg:hidden",
                        open && "rotate-180"
                    )}
                >
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <ul
                id={id}
                className={twMerge(
                    "flex-col gap-3 pb-5 lg:pb-0 lg:flex",
                    open ? "flex" : "hidden"
                )}
            >
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-[14px] leading-[140%] text-white/80 transition-colors duration-300 hover:text-beige"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
