import { WEB_BOND_URL } from "@/constants/constants";
import Image from "next/image";
import DecorativeEllipsis from "../decorativeEllipsis/DecorativeEllipsis";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";

export default function Rights() {
    const currentYear = new Date().getFullYear();

    return (
        <div className="flex flex-col md:flex-row md:justify-between items-center justify-center w-full">
            <motion.p
                variants={fadeInAnimation({ delay: 1 })}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="text-[16px] leading-[181%] uppercase tracking-[0.64px] mb-4.5 md:mb-0"
            >
                © {currentYear} Nbyg Bornholm ApS
            </motion.p>
            <DecorativeEllipsis
                uniqueKey="rights-ellipsis"
                delay={1.4}
                staggerDelay={0.1}
                className="hidden lg:flex"
            />
            <motion.a
                variants={fadeInAnimation({ delay: 1.1 })}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: true, amount: 0.1 }}
                href={WEB_BOND_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Created by WebBond Agency"
                className="group flex items-center gap-3 xl:hover:opacity-90 transition-opacity duration-300"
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
            </motion.a>
        </div>
    );
}
