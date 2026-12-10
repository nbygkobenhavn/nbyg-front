import Container from "../../shared/container/Container";
import SectionTitle from "../../shared/titles/SectionTitle";
import { reviewsData } from "./reviewsData";
import ReviewsBlock from "./ReviewsBlock";
import ReviewsDecorations from "./ReviewsDecorations";
import { fadeInAnimation } from "@/utils/animationVariants";
import * as motion from "motion/react-client";

export default function Reviews() {
    return (
        <section className="py-25 lg:pt-[138px] lg:pb-0">
            <Container className="relative">
                <ReviewsDecorations />
                <div className="mb-10 lg:mb-14">
                    <SectionTitle className="mb-6 xl:text-[64px] md:mb-8">
                        Anmeldelser
                    </SectionTitle>
                    <motion.p
                        variants={fadeInAnimation({ delay: 0.2, y: 20 })}
                        initial="hidden"
                        whileInView="visible"
                        exit="exit"
                        viewport={{ once: true, amount: 0.1 }}
                        className="text-[18px] leading-[111%] font-light"
                    >
                        Hvad vores kunder siger om os
                    </motion.p>
                </div>
                <ReviewsBlock reviews={reviewsData} />
            </Container>
        </section>
    );
}
