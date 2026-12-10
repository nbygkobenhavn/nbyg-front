"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

// Stored when the card is shown (not only when it's closed): one show per 30 days, per device
const SHOWN_KEY = "nbyg-pwa-prompt-shown-at";
const QUIET_DAYS = 30;
const SHOW_DELAY_MS = 8000;
const AUTO_HIDE_MS = 15000;

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function recentlyShown() {
  try {
    const at = Math.max(
      Number(localStorage.getItem(SHOWN_KEY) || 0),
      // key used by the first version of this card
      Number(localStorage.getItem("nbyg-pwa-dismissed-at") || 0)
    );
    return Date.now() - at < QUIET_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    // No storage (private mode): don't risk nagging on every page
    return true;
  }
}

function markShown() {
  try {
    localStorage.setItem(SHOWN_KEY, String(Date.now()));
  } catch {
    /* private mode */
  }
}

function isIosSafari() {
  const ua = navigator.userAgent;
  const ios =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="inline -mt-1 mx-0.5">
      <path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  );
}

/**
 * Registers the service worker and shows a glass "install the app" card:
 * - Chrome/Edge/Android: uses the native beforeinstallprompt dialog.
 * - iOS Safari (no native prompt): explains Del → Føj til hjemmeskærm.
 * Shown at most once per 30 days per device (even if ignored), hides itself after 15 s,
 * never shown when the site is already installed.
 */
export default function PwaInstall() {
  const deferred = useRef<BeforeInstallPromptEvent | null>(null);
  const [mode, setMode] = useState<"native" | "ios" | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    }

    if (isStandalone() || recentlyShown()) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let scheduled = false;

    const show = (next: "native" | "ios") => {
      if (recentlyShown()) return;
      markShown();
      setMode(next);
      hideTimer = setTimeout(() => setMode(null), AUTO_HIDE_MS);
    };

    const onPrompt = (e: Event) => {
      e.preventDefault();
      deferred.current = e as BeforeInstallPromptEvent;
      // Chrome can fire this more than once: schedule the card only once
      if (scheduled) return;
      scheduled = true;
      timer = setTimeout(() => show("native"), SHOW_DELAY_MS);
    };
    const onInstalled = () => {
      deferred.current = null;
      setMode(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    if (isIosSafari()) {
      scheduled = true;
      timer = setTimeout(() => show("ios"), SHOW_DELAY_MS);
    }

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    markShown();
    setMode(null);
  };

  const install = async () => {
    const e = deferred.current;
    if (!e) return;
    await e.prompt();
    const { outcome } = await e.userChoice;
    deferred.current = null;
    if (outcome === "accepted") setMode(null);
    else dismiss();
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Installer Nbyg som app"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed z-[60] bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[420px] sm:left-auto sm:right-6 sm:translate-x-0 sm:bottom-6
          rounded-[20px] border border-white/15 bg-black/40 backdrop-blur-[38px] shadow-[inset_0px_4px_12px_rgba(255,255,255,0.12),0_12px_40px_rgba(0,0,0,0.5)]
          p-4 text-white"
        >
          <div className="flex items-start gap-3">
            <Image src="/icons/icon-192.png" alt="" width={48} height={48} className="size-12 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <p className="font-find-sans-pro uppercase text-[16px] leading-[120%]">Installer Nbyg som app</p>
              {mode === "native" ? (
                <p className="mt-1 text-[13px] leading-[140%] text-white/75">
                  Hurtig adgang til priser, projekter og kontakt direkte fra din hjemmeskærm.
                </p>
              ) : (
                <p className="mt-1 text-[13px] leading-[140%] text-white/75">
                  Tryk på Del <ShareIcon /> nederst i Safari og vælg <span className="text-white">“Føj til hjemmeskærm”</span>.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Luk"
              className="-mr-1 -mt-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:text-beige"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          {mode === "native" && (
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={install}
                className="flex-1 cursor-pointer rounded-full bg-white px-5 py-3 text-[14px] font-normal text-black transition hover:bg-beige"
              >
                Installer
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="cursor-pointer rounded-full border border-white/25 px-5 py-3 text-[14px] text-white transition hover:border-beige hover:text-beige"
              >
                Ikke nu
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
