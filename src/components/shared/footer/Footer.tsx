import Container from "../container/Container";
import SocialsGroup from "./SocialsGroup";
import FooterContacts from "./FooterContacts";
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
                <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_3fr] gap-x-6 gap-y-8 lg:gap-y-10 pb-0 lg:pb-14">
                    <motion.div
                        variants={fadeInAnimation({ delay: 0.1, y: 20 })}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="col-span-2 lg:col-span-1 flex flex-col items-start gap-7"
                    >
                        <p className="font-find-sans-pro text-[14px] lg:text-[16px] leading-[120%] uppercase">
                            Nbyg Bornholm A<span className="lowercase">p</span>S
                        </p>
                        <FooterContacts />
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
