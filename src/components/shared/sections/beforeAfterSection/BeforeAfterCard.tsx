import { SanityImage } from "@/components/shared/SanityImage";
import {
  resolveImageAlt,
  resolveImageSrc,
  type ImageSource,
} from "@/utils/resolveImageSrc";

interface BeforeAfterCardProps {
  slide: {
    _key?: string;
    beforeImage: ImageSource;
    afterImage: ImageSource;
  };
  /** Opens the before/after lightbox on the clicked photo */
  onOpen?: (which: "before" | "after") => void;
}

const labelClass =
  "pointer-events-none absolute left-2 bottom-3 px-3.5 py-3 font-find-sans-pro text-[16px] font-light leading-[120%] uppercase rounded-[8px] bg-white/6 shadow-[inset_0px_4px_12.6px_rgba(255,255,255,0.12)] backdrop-blur-[38px]";

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function Photo({
  image,
  label,
  fallbackAlt,
  onClick,
  className = "",
}: {
  image: ImageSource;
  label: string;
  fallbackAlt: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Åbn ${label.toLowerCase()}-billede i stor visning`}
      className={`group/photo relative block w-full h-[140px] lg:h-[148px] overflow-hidden cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-beige ${className}`}
    >
      <SanityImage
        src={resolveImageSrc(image)}
        fill
        alt={resolveImageAlt(image, fallbackAlt)}
        sizes="(max-width: 1024px) 85vw, 400px"
        className="object-cover transition-transform duration-500 ease-out xl:group-hover/photo:scale-105"
      />
      <span className={labelClass}>{label}</span>
      <span className="pointer-events-none absolute right-2 top-2 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur-[38px] shadow-[inset_0px_4px_12px_rgba(255,255,255,0.12)] opacity-90 transition duration-300 xl:opacity-0 xl:group-hover/photo:opacity-100">
        <ExpandIcon />
      </span>
    </button>
  );
}

export default function BeforeAfterCard({ slide, onOpen }: BeforeAfterCardProps) {
  const { beforeImage, afterImage } = slide;

  return (
    <div className="rounded-[8px] overflow-hidden">
      <Photo
        image={beforeImage}
        label="før"
        fallbackAlt="Før billede"
        onClick={() => onOpen?.("before")}
        className="mb-5 lg:mb-1"
      />
      <Photo
        image={afterImage}
        label="efter"
        fallbackAlt="Efter billede"
        onClick={() => onOpen?.("after")}
      />
    </div>
  );
}
