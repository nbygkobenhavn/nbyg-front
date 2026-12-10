import { BORNHOLM_SITE_URL, WEB_BOND_URL } from "@/constants/constants";
import Link from "next/link";
import Image from "next/image";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";

const LEGAL_LINKS = [
    { href: "/privatlivspolitik", label: "Privatlivspolitik" },
    { href: "/cookiepolitik", label: "Cookiepolitik" },
];

/** Bottom bar: copyright, legal pages and the WebBond credit. */
export default function Rights() {
    const currentYear = new Date().getFullYear();

    return (
        <motion.div
            variants={fadeInAnimation({ delay: 0.3 })}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 w-full pt-8 lg:border-t lg:border-white/10"
        >
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3">
                <p className="text-[12px] leading-[150%] text-white/50">
                    © {currentYear} Nbyg København
                </p>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {LEGAL_LINKS.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-[12px] leading-[150%] text-white/70 transition-colors duration-300 hover:text-beige"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <a
                            href={BORNHOLM_SITE_URL}
                            target="_blank"
                            rel="noopener"
                            className="text-[12px] leading-[150%] text-white/70 transition-colors duration-300 hover:text-beige"
                        >
                            Nbyg på Bornholm
                        </a>
                    </li>
                </ul>
            </div>

            <a
                href={WEB_BOND_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Created by WebBond Agency"
                className="group flex items-center gap-3 shrink-0"
            >
                <span className="text-[12px] leading-[125%] uppercase font-medium tracking-[0.06em] text-grey transition-colors duration-300 group-hover:text-beige">
                    Created by
                </span>
                <Image
                    src="/images/footer/webbond-planet.webp"
                    alt=""
                    width={80}
                    height={80}
                    className="size-7 lg:size-8 animate-[spin_12s_linear_infinite] motion-reduce:animate-none drop-shadow-[0_0_8px_rgba(255,0,0,0.35)]"
                />
                <Image
                    src="/images/footer/webbond-logo-white.webp"
                    alt="WebBond Agency"
                    width={240}
                    height={28}
                    className="h-[18px] lg:h-[22px] w-auto transition-[filter] duration-300 group-hover:[filter:brightness(0)_saturate(100%)_invert(83%)_sepia(32%)_saturate(1000%)_hue-rotate(320deg)_brightness(103%)]"
                />
            </a>
        </motion.div>
    );
}
