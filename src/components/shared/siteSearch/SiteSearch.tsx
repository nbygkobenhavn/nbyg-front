"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import type { DynamicPage } from "@/types/dynamicPage";
import {
    type SearchGroup,
    type SearchIndexResponse,
    type SearchItem,
    buildBaseIndex,
    buildRemoteIndex,
    searchItems,
} from "./searchIndex";

/* Minimal typing for the Web Speech API (not in TS DOM lib everywhere). */
interface SpeechRecognitionResultLike {
    0: { transcript: string };
    isFinal: boolean;
}
interface SpeechRecognitionEventLike {
    resultIndex: number;
    results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
    lang: string;
    interimResults: boolean;
    continuous: boolean;
    maxAlternatives: number;
    onresult: ((e: SpeechRecognitionEventLike) => void) | null;
    onend: (() => void) | null;
    onerror: ((e: { error: string }) => void) | null;
    start: () => void;
    stop: () => void;
    abort: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognition(): SpeechRecognitionCtor | null {
    if (typeof window === "undefined") return null;
    const w = window as unknown as {
        SpeechRecognition?: SpeechRecognitionCtor;
        webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const noopSubscribe = () => () => {};

const GROUP_ORDER: SearchGroup[] = ["Byggeydelser", "Områder", "Sider", "Blog", "Projekter"];
const MAX_PER_GROUP = 6;

function SearchIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

function MicIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
            <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

interface SiteSearchProps {
    dynamicPagesList: DynamicPage[];
    className?: string;
}

/** Header search with voice input (Web Speech API, Danish). */
export default function SiteSearch({ dynamicPagesList, className }: SiteSearchProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [remote, setRemote] = useState<SearchItem[]>([]);
    const [listening, setListening] = useState(false);
    // false on the server and during hydration, real value after.
    const voiceSupported = useSyncExternalStore(
        noopSubscribe,
        () => Boolean(getSpeechRecognition()),
        () => false
    );
    const [voiceError, setVoiceError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
    const loadedRef = useRef(false);

    const baseIndex = useMemo(() => buildBaseIndex(dynamicPagesList), [dynamicPagesList]);
    const results = useMemo(
        () => searchItems([...baseIndex, ...remote], query),
        [baseIndex, remote, query]
    );
    const grouped = useMemo(() => {
        const map = new Map<SearchGroup, SearchItem[]>();
        for (const item of results) {
            const list = map.get(item.group) ?? [];
            if (list.length < MAX_PER_GROUP) list.push(item);
            map.set(item.group, list);
        }
        return GROUP_ORDER.filter((g) => map.has(g)).map((g) => [g, map.get(g)!] as const);
    }, [results]);
    const quickLinks = useMemo(
        () => baseIndex.filter((i) => i.group === "Byggeydelser" && !i.title.includes("–")).slice(0, 8),
        [baseIndex]
    );

    const stopListening = useCallback(() => {
        recognitionRef.current?.abort();
        recognitionRef.current = null;
        setListening(false);
    }, []);

    const close = useCallback(() => {
        stopListening();
        setOpen(false);
        setQuery("");
        setVoiceError(null);
    }, [stopListening]);

    const openSearch = useCallback(() => {
        setOpen(true);
        if (!loadedRef.current) {
            loadedRef.current = true;
            fetch("/api/search-index")
                .then((res) => {
                    if (!res.ok) throw new Error("search index");
                    return res.json() as Promise<SearchIndexResponse>;
                })
                .then((data) => setRemote(buildRemoteIndex(data)))
                .catch(() => {
                    loadedRef.current = false;
                });
        }
    }, []);

    // Cmd/Ctrl+K opens, Escape closes.
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                openSearch();
            } else if (e.key === "Escape") {
                close();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [openSearch, close]);

    useEffect(() => {
        // Don't pop up the phone keyboard while the microphone is listening.
        if (open && !recognitionRef.current) setTimeout(() => inputRef.current?.focus(), 50);
    }, [open]);

    const startListening = () => {
        const Ctor = getSpeechRecognition();
        if (!Ctor) return;
        if (listening) {
            stopListening();
            return;
        }
        setVoiceError(null);
        const recognition = new Ctor();
        recognition.lang = "da-DK";
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = (e) => {
            let text = "";
            for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
            setQuery(text);
        };
        recognition.onerror = (e) => {
            setVoiceError(
                e.error === "not-allowed" || e.error === "service-not-allowed"
                    ? "Giv adgang til mikrofonen for at søge med stemmen."
                    : e.error === "no-speech"
                      ? "Vi hørte ikke noget. Prøv igen."
                      : null
            );
        };
        recognition.onend = () => {
            setListening(false);
            recognitionRef.current = null;
        };
        recognitionRef.current = recognition;
        setListening(true);
        recognition.start();
    };

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    openSearch();
                    // Start listening right away (needs this click as the user gesture).
                    if (voiceSupported && !listening) startListening();
                }}
                aria-label={voiceSupported ? "Søg med stemmen" : "Søg på siden"}
                title="Stemmesøgning"
                className={twMerge(
                    "flex items-center justify-center size-8 lg:size-12 rounded-full border border-white/70 text-white transition-colors duration-300 hover:border-beige hover:text-beige cursor-pointer",
                    className
                )}
            >
                <MicIcon className="size-4 lg:size-5" />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="site-search"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-md no-doc-scroll flex items-start justify-center px-4 pt-20 lg:pt-28"
                        onClick={close}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Søg"
                    >
                        <motion.div
                            initial={{ y: -16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -16, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-[760px] rounded-[20px] border border-white/10 bg-[#0d0d0d] shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden"
                        >
                            <form
                                role="search"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const first = results[0];
                                    if (first) {
                                        window.location.href = first.href;
                                    }
                                }}
                                className="flex items-center gap-3 px-4 lg:px-6 h-16 lg:h-[72px] border-b border-white/10"
                            >
                                <SearchIcon className="size-5 text-white/60 shrink-0" />
                                <input
                                    ref={inputRef}
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder={listening ? "Lytter… sig fx “nyt tag”" : "Søg efter ydelser, guides og projekter"}
                                    aria-label="Søg på siden"
                                    className="flex-1 min-w-0 bg-transparent text-[16px] lg:text-[18px] text-white placeholder:text-white/40 outline-none [&::-webkit-search-cancel-button]:hidden"
                                />
                                {voiceSupported && (
                                    <button
                                        type="button"
                                        onClick={startListening}
                                        aria-label={listening ? "Stop stemmesøgning" : "Søg med stemmen"}
                                        aria-pressed={listening}
                                        className={twMerge(
                                            "relative flex items-center justify-center size-10 rounded-full border transition-colors duration-300 cursor-pointer shrink-0",
                                            listening
                                                ? "border-beige bg-beige text-black"
                                                : "border-white/30 text-white hover:border-beige hover:text-beige"
                                        )}
                                    >
                                        {listening && (
                                            <span className="absolute inset-0 rounded-full bg-beige/50 animate-ping" />
                                        )}
                                        <MicIcon className="relative size-5" />
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={close}
                                    className="text-[12px] uppercase tracking-[0.08em] text-white/50 hover:text-beige transition-colors cursor-pointer shrink-0"
                                >
                                    Luk
                                </button>
                            </form>

                            <div className="max-h-[60dvh] overflow-y-auto px-4 lg:px-6 py-5">
                                {voiceError && (
                                    <p className="mb-4 text-[13px] text-beige">{voiceError}</p>
                                )}
                                {query.trim().length < 2 ? (
                                    <div>
                                        <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-white/45">
                                            Populære ydelser
                                        </p>
                                        <ul className="flex flex-wrap gap-2">
                                            {quickLinks.map((item) => (
                                                <li key={item.href}>
                                                    <Link
                                                        href={item.href}
                                                        onClick={close}
                                                        className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-[13px] text-white/85 transition-colors hover:border-beige hover:text-beige"
                                                    >
                                                        {item.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                        {voiceSupported && (
                                            <p className="mt-5 text-[13px] text-white/50">
                                                Tryk på mikrofonen og sig, hvad du leder efter.
                                            </p>
                                        )}
                                    </div>
                                ) : grouped.length === 0 ? (
                                    <p className="text-[14px] text-white/70">
                                        Ingen resultater for “{query}”.{" "}
                                        <Link href="/kontakt-os" onClick={close} className="text-beige underline underline-offset-4">
                                            Kontakt os
                                        </Link>{" "}
                                        – vi hjælper gerne.
                                    </p>
                                ) : (
                                    <div className="flex flex-col gap-6">
                                        {grouped.map(([group, items]) => (
                                            <section key={group}>
                                                <p className="mb-2 text-[11px] uppercase tracking-[0.12em] text-white/45">
                                                    {group}
                                                </p>
                                                <ul className="flex flex-col">
                                                    {items.map((item) => (
                                                        <li key={item.href}>
                                                            <Link
                                                                href={item.href}
                                                                onClick={close}
                                                                className="group flex flex-col gap-0.5 rounded-[10px] px-3 py-2.5 -mx-3 transition-colors hover:bg-white/5"
                                                            >
                                                                <span className="text-[15px] text-white transition-colors group-hover:text-beige">
                                                                    {item.title}
                                                                </span>
                                                                {item.description && (
                                                                    <span className="text-[12px] text-white/50 line-clamp-1">
                                                                        {item.description}
                                                                    </span>
                                                                )}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
