import * as motion from "motion/react-client";

/**
 * Full-bleed brand wordmark at the very bottom of the footer.
 * The SVG viewBox matches the natural width of the text in findSans at
 * font-size 100 (~1130 units), so it scales edge to edge at any viewport
 * width. textLength with lengthAdjust="spacing" keeps it full width even
 * before the web font loads, without distorting the glyphs.
 */
export default function FooterWordmark() {
    return (
        <div
            aria-hidden="true"
            className="mt-8 lg:mt-16 px-2 lg:px-4 pb-3 lg:pb-6 overflow-hidden select-none pointer-events-none"
        >
            <motion.svg
                initial={{ opacity: 0, y: "35%" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                viewBox="0 0 1130 82"
                className="block w-full h-auto"
                role="presentation"
            >
                <defs>
                    <linearGradient
                        id="footer-wordmark-gradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop offset="0%" stopColor="#ffc189" />
                        <stop offset="45%" stopColor="#b86d29" />
                        <stop offset="100%" stopColor="#3a1d04" />
                    </linearGradient>
                </defs>
                <text
                    x="0"
                    y="76"
                    textLength="1130"
                    lengthAdjust="spacing"
                    fill="url(#footer-wordmark-gradient)"
                    className="font-find-sans-pro uppercase"
                    style={{ fontSize: 100 }}
                >
                    Nbyg København
                </text>
            </motion.svg>
        </div>
    );
}
