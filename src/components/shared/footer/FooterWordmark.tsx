/**
 * Великий напис NBYG KØBENHAVN на всю ширину футера.
 * SVG з textLength, щоб текст точно заповнював ширину на будь-якому екрані.
 */
export default function FooterWordmark() {
    return (
        <div className="w-full mt-12 lg:mt-20 select-none" aria-hidden="true">
            <svg
                viewBox="0 0 1000 118"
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
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                    </linearGradient>
                </defs>
                <text
                    x="0"
                    y="104"
                    textLength="1000"
                    lengthAdjust="spacingAndGlyphs"
                    fill="url(#footer-wordmark-gradient)"
                    className="font-find-sans-pro uppercase"
                    style={{ fontSize: 132, fontWeight: 300, letterSpacing: 0 }}
                >
                    NBYG KØBENHAVN
                </text>
            </svg>
        </div>
    );
}
