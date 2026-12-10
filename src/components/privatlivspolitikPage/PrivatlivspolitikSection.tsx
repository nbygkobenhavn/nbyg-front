import Link from "next/link";
import Container from "@/components/shared/container/Container";
import * as motion from "motion/react-client";
import { fadeInAnimation } from "@/utils/animationVariants";
import CookieHeading from "../cookiepolitikPage/CookieHeading";
import CookieParagraph from "../cookiepolitikPage/CookieParagraph";
import CookieAddress from "../cookiepolitikPage/CookieAddress";

const counter =
    "[counter-increment:section-counter] before:[content:counter(section-counter)_'.'] before:mr-2";

const SECTIONS: { title: string; text: React.ReactNode }[] = [
    {
        title: "Dataansvarlig",
        text: "Nbyg København (CVR 38879723) er dataansvarlig for behandlingen af de personoplysninger, som vi modtager om dig via denne hjemmeside, telefon og e-mail. Vores kontaktoplysninger finder du nederst på siden.",
    },
    {
        title: "Hvilke oplysninger vi indsamler",
        text: "Når du kontakter os via kontaktformularen, prisberegnerne, telefon eller e-mail, behandler vi de oplysninger, du selv giver os: navn, telefonnummer, e-mailadresse, adresse på byggestedet og beskrivelse af opgaven, eventuelt med billeder. Når du besøger hjemmesiden, indsamles tekniske oplysninger via cookies, hvis du har givet samtykke til det.",
    },
    {
        title: "Formål og retsgrundlag",
        text: "Vi bruger oplysningerne til at besvare din henvendelse, give tilbud, planlægge og udføre opgaven samt fakturere. Retsgrundlaget er at indgå og opfylde en aftale med dig (databeskyttelsesforordningens art. 6, stk. 1, litra b), vores legitime interesse i at besvare henvendelser (art. 6, stk. 1, litra f) og regler i bogføringsloven (art. 6, stk. 1, litra c). Statistik- og marketingcookies bruges kun med dit samtykke (art. 6, stk. 1, litra a).",
    },
    {
        title: "Modtagere af oplysninger",
        text: "Vi sælger aldrig dine oplysninger. Vi bruger databehandlere til drift af hjemmesiden, afsendelse af e-mails fra formularer og webanalyse. De behandler kun oplysningerne efter vores instruks. Hvis en leverandør er placeret uden for EU/EØS, sker overførslen på grundlag af EU-Kommissionens standardkontraktbestemmelser eller en tilsvarende gyldig overførselsordning.",
    },
    {
        title: "Opbevaring",
        text: "Henvendelser, der ikke fører til en aftale, slettes senest 12 måneder efter sidste kontakt. Oplysninger om udførte opgaver og fakturaer opbevares i 5 år efter regnskabsårets udløb, som bogføringsloven kræver.",
    },
    {
        title: "Dine rettigheder",
        text: "Du har ret til indsigt i de oplysninger, vi behandler om dig, og ret til at få dem berigtiget eller slettet. Du kan også gøre indsigelse mod behandlingen, bede om begrænsning eller dataportabilitet og til enhver tid trække et samtykke tilbage. Kontakt os på e-mail, hvis du vil bruge dine rettigheder.",
    },
    {
        title: "Klage",
        text: (
            <>
                Du kan klage over vores behandling af personoplysninger til
                Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby,{" "}
                <a
                    href="https://www.datatilsynet.dk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                >
                    www.datatilsynet.dk
                </a>
                .
            </>
        ),
    },
    {
        title: "Cookies",
        text: (
            <>
                Læs mere om, hvordan vi bruger cookies, i vores{" "}
                <Link
                    href="/cookiepolitik"
                    className="underline underline-offset-4"
                >
                    cookiepolitik
                </Link>
                .
            </>
        ),
    },
];

export default function PrivatlivspolitikSection() {
    return (
        <section className="[counter-reset:section-counter] py-25 lg:pt-[127px] lg:pb-0">
            <Container className="relative">
                <motion.h1
                    initial="hidden"
                    whileInView="visible"
                    exit="exit"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={fadeInAnimation({ scale: 0.95, y: 10 })}
                    className="font-medium mb-8"
                >
                    Privatlivspolitik
                </motion.h1>
                {SECTIONS.map((section, i) => (
                    <div key={section.title}>
                        <CookieHeading delay={0.05 + i * 0.05} className={counter}>
                            {section.title}
                        </CookieHeading>
                        <CookieParagraph delay={0.1 + i * 0.05} className="mb-8">
                            {section.text}
                        </CookieParagraph>
                    </div>
                ))}
                <CookieHeading className={counter}>Kontaktoplysninger</CookieHeading>
                <CookieAddress staggerDelay={0.05} className="mb-8" />
            </Container>
        </section>
    );
}
