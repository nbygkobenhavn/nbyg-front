import Link from "next/link";
import Container from "../container/Container";
import SocialsGroup from "./SocialsGroup";
import Rights from "./Rights";
import FooterWordmark from "./FooterWordmark";
import FooterNav from "./FooterNav";
import type { DynamicPage } from "@/types/dynamicPage";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";

interface FooterProps {
    dynamicPagesList?: DynamicPage[] | null;
}

export default function Footer({ dynamicPagesList }: FooterProps) {
    return (
        <footer className="pt-15 lg:pt-[120px]">
            <Container>
                <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-x-6 gap-y-10 pb-10 lg:pb-14">
                    <motion.div
                        variants={fadeInAnimation({ delay: 0.1, y: 20 })}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="col-span-2 lg:col-span-1 flex flex-col items-start gap-6"
                    >
                        <p className="font-find-sans-pro text-[20px] lg:text-[24px] leading-[120%] uppercase max-w-[320px]">
                            Tømrer og byggefirma i København
                        </p>
                        <Link
                            href="/kontakt-os"
                            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-white text-[14px] transition-colors duration-300 xl:hover:bg-white/10"
                        >
                            Få et uforpligtende tilbud
                        </Link>
                        <SocialsGroup className="-ml-1.5" />
                    </motion.div>

                    <FooterNav dynamicPagesList={dynamicPagesList} />
                </div>

                <Rights />
            </Container>
            <FooterWordmark />
        </footer>
    );
}
