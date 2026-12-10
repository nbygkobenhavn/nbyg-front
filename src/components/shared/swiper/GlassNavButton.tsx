import { forwardRef, type ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";
import ShevronIcon from "../icons/ShevronIcon";

interface GlassNavButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "prev" | "next";
}

/**
 * Round frosted-glass arrow, same glass as the fixed header pill.
 * Sits on top of slides, so it carries a soft dark shadow to stay readable on light photos.
 */
const GlassNavButton = forwardRef<HTMLButtonElement, GlassNavButtonProps>(
  function GlassNavButton({ direction, className, ...props }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={direction === "prev" ? "Forrige slide" : "Næste slide"}
        className={twMerge(
          "group pointer-events-auto flex size-11 lg:size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full",
          "border border-white/20 bg-black/25 text-white backdrop-blur-[38px]",
          "shadow-[inset_0px_4px_12px_rgba(255,255,255,0.12),0_6px_24px_rgba(0,0,0,0.35)]",
          "transition duration-300 ease-out",
          "xl:hover:bg-white/15 xl:hover:border-beige xl:hover:text-beige active:scale-95",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige",
          "disabled:pointer-events-none disabled:opacity-0",
          className
        )}
        {...props}
      >
        <ShevronIcon
          className={twMerge(
            "size-6 lg:size-7 transition-transform duration-300",
            direction === "prev"
              ? "-rotate-90 -translate-x-px xl:group-hover:-translate-x-0.5"
              : "rotate-90 translate-x-px xl:group-hover:translate-x-0.5"
          )}
        />
      </button>
    );
  }
);

export default GlassNavButton;
