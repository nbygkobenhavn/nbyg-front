import {
    ADDRESS,
    ADDRESS_URL,
    CONTACT_PHONE,
    CVR,
    EMAIL,
    WEB_BOND_URL,
} from "@/constants/constants";
import { contactsPhoneRegex } from "@/regex/regex";
import Image from "next/image";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";

const itemClass =
    "text-[12px] lg:text-[13px] leading-[150%] uppercase tracking-[0.04em] text-white/80";
const linkClass = `${itemClass} transition-colors duration-300 xl:hover:text-white`;

/** Bottom bar: all company details in one block + copyright + credit. */
export default function Rights() {
    const currentYear = new Date().getFullYear();

    return (
        <motion.div
            variants={fadeInAnimation({ delay: 0.3 })}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 w-full pt-8 border-t border-white/10"
        >
            <div className="flex flex-col gap-2">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <li className={`${itemClass} text-white font-medium`}>
                        Nbyg Bornholm A<span className="lowercase">p</span>S
                    </li>
                    <li>
                        <a href={`tel:${CONTACT_PHONE}`} className={linkClass}>
                            {CONTACT_PHONE.replace(
                                contactsPhoneRegex,
                                "+45 $1 $2 $3 $4"
                            )}
                        </a>
                    </li>
                    <li>
                        <a href={`mailto:${EMAIL}`} className={linkClass}>
                            {EMAIL}
                        </a>
                    </li>
                    <li className={itemClass}>CVR: {CVR}</li>
                    <li>
                        <a
                            href={ADDRESS_URL}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className={linkClass}
                        >
                            {ADDRESS}
                        </a>
                    </li>
                </ul>
                <p className="text-[12px] leading-[150%] text-white/50">
                    © {currentYear} Nbyg Bornholm ApS. Alle rettigheder
                    forbeholdes.
                </p>
            </div>

            <a
                href={WEB_BOND_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Created by WebBond Agency"
                className="flex items-center gap-3 shrink-0 xl:hover:opacity-90 transition-opacity duration-300"
            >
                <span className="text-[12px] leading-[125%] uppercase font-medium tracking-[0.06em] text-grey">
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
                    className="h-[18px] lg:h-[22px] w-auto"
                />
            </a>
        </motion.div>
    );
}
