"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import {
  ReactNode,
  useRef,
  useLayoutEffect,
  useEffect,
  useState,
  type MouseEvent,
} from "react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import { Swiper } from "swiper/react";
import { SwiperOptions } from "swiper/types";
import type { Swiper as SwiperType } from "swiper";
import type { SwiperModule } from "swiper/types";
import GlassNavButton from "./GlassNavButton";
import { twMerge } from "tailwind-merge";

interface SwiperWrapperProps {
  children: ReactNode;
  breakpoints: SwiperOptions["breakpoints"];
  swiperClassName: string;
  loop?: boolean;
  uniqueKey?: string;
  component?: ReactNode;
  additionalModules?: SwiperModule[];
  additionalOptions?: Partial<SwiperOptions>;
  showNavigation?: boolean;
  /** Slider sits in a w-screen wrapper that starts at the container edge: keep the right arrow inside the viewport */
  fullBleed?: boolean;
  buttonsClassName?: string;
  showCoverflowEffect?: boolean;
  centeredSlides?: boolean;
  onSwiper?: (swiper: SwiperType) => void;
  onSlideChange?: (swiper: SwiperType) => void;
}

export default function SwiperWrapper({
  children,
  breakpoints,
  swiperClassName,
  loop = false,
  uniqueKey,
  component,
  additionalModules = [],
  additionalOptions = {},
  showNavigation = true,
  fullBleed = false,
  buttonsClassName,
  showCoverflowEffect = false,
  centeredSlides = false,
  onSwiper,
  onSlideChange,
}: SwiperWrapperProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperInstanceRef = useRef<SwiperType | null>(null);
  const navigationSetupRef = useRef(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const [fullBleedRight, setFullBleedRight] = useState<number | null>(null);

  // w-screen sliders start at the container edge and run past the viewport:
  // mirror the left offset on the right so the next-arrow stays on screen.
  useEffect(() => {
    if (!fullBleed || !showNavigation) return;
    const measure = () => {
      const el = frameRef.current;
      if (!el) return;
      // Undo the reveal animation's centred scale: layout width is offsetWidth
      const rect = el.getBoundingClientRect();
      const left = rect.left + (rect.width - el.offsetWidth) / 2;
      const overflow = Math.max(
        0,
        left + el.offsetWidth - document.documentElement.clientWidth
      );
      const gap = window.innerWidth >= 1024 ? 16 : window.innerWidth >= 640 ? 12 : 8;
      setFullBleedRight(overflow + gap);
    };
    const frame = requestAnimationFrame(measure);
    // Re-measure once the slider's reveal animation has settled
    let settle: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        clearTimeout(settle);
        settle = setTimeout(measure, 1600);
      }
    });
    if (frameRef.current) io.observe(frameRef.current);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      io.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [fullBleed, showNavigation]);

  // Функція для налаштування навігації
  const setupNavigation = (swiperInstance: SwiperType) => {
    if (
      prevRef.current &&
      nextRef.current &&
      swiperInstance.params.navigation &&
      typeof swiperInstance.params.navigation === "object" &&
      !navigationSetupRef.current
    ) {
      navigationSetupRef.current = true;
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      try {
        swiperInstance.navigation?.destroy();
      } catch {
        /* navigation ще не ініціалізований */
      }
      swiperInstance.navigation?.init();
      swiperInstance.navigation?.update();

      setIsBeginning(swiperInstance.isBeginning);
      setIsEnd(swiperInstance.isEnd);
    }
  };

  const handlePrevClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const s = swiperInstanceRef.current;
    if (!s || (s.isBeginning && !s.params.loop)) return;
    s.slidePrev();
  };

  const handleNextClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const s = swiperInstanceRef.current;
    if (!s || (s.isEnd && !s.params.loop)) return;
    s.slideNext();
  };

  // Прив'язуємо кнопки навігації після рендеру
  useLayoutEffect(() => {
    if (!showNavigation) return;
    const swiperInstance = swiperInstanceRef.current;
    if (swiperInstance && prevRef.current && nextRef.current) {
      setupNavigation(swiperInstance);
    }
  });

  return (
    <>
      <div ref={frameRef} className="relative w-full min-w-0">
        <Swiper
          key={`${uniqueKey}-swiper`}
          onSwiper={(swiper) => {
            swiperInstanceRef.current = swiper;
            navigationSetupRef.current = false;
            onSwiper?.(swiper);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
            onSlideChange?.(swiper);
          }}
          centeredSlides={centeredSlides}
          breakpoints={breakpoints}
          navigation={
            showNavigation
              ? {
                  prevEl: ".custom-prev",
                  nextEl: ".custom-next",
                }
              : false
          }
          loop={loop}
          speed={1000}
          coverflowEffect={
            showCoverflowEffect
              ? {
                  rotate: 0,
                  depth: 100,
                  stretch: 0,
                  modifier: 1,
                  slideShadows: false,
                }
              : {}
          }
          effect={showCoverflowEffect ? "coverflow" : ""}
          modules={[
            ...(showNavigation ? [Navigation] : []),
            ...(showCoverflowEffect ? [EffectCoverflow] : []),
            ...additionalModules,
          ]}
          className={swiperClassName}
          {...additionalOptions}
        >
          {children}
        </Swiper>
        {showNavigation && (
          /* Arrows float on the slider edges (like the Galleri slider) instead of taking a row below it */
          <div
            key={`${uniqueKey}-buttons`}
            style={fullBleedRight != null ? { right: fullBleedRight } : undefined}
            className={twMerge(
              "pointer-events-none absolute inset-y-0 left-2 right-2 sm:left-3 sm:right-3 lg:left-4 lg:right-4 z-20 flex items-center justify-between",
              buttonsClassName
            )}
          >
            <GlassNavButton
              ref={prevRef}
              direction="prev"
              disabled={isBeginning && !loop}
              className="custom-prev"
              onClick={handlePrevClick}
            />
            <GlassNavButton
              ref={nextRef}
              direction="next"
              disabled={isEnd && !loop}
              className="custom-next"
              onClick={handleNextClick}
            />
          </div>
        )}
      </div>
      {component && <div key={`${uniqueKey}-component`}>{component}</div>}
    </>
  );
}
