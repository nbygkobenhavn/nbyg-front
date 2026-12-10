"use client";
import { useMemo, useState } from "react";
import { SwiperSlide } from "swiper/react";
import SwiperWrapper from "../../swiper/SwiperWrapper";
import BeforeAfterCard from "./BeforeAfterCard";
import AppLightbox, {
  type AppLightboxSlide,
} from "@/components/shared/lightbox/AppLightbox";
import { galleryItemsToLightboxImages } from "@/components/shared/lightbox/galleryItemsToLightboxImages";
import type { ImageSource } from "@/utils/resolveImageSrc";

interface BeforeAfterSliderProps {
  slides: Array<{
    _key?: string;
    beforeImage: ImageSource;
    afterImage: ImageSource;
  }>;
}

// Lightbox shows the whole original photo: drop any crop/hotspot saved for the card
function uncropped(image: ImageSource): ImageSource {
  if (typeof image === "object" && image && "asset" in image) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { crop, hotspot, ...rest } = image;
    return rest as ImageSource;
  }
  return image;
}

export default function BeforeAfterSlider({ slides }: BeforeAfterSliderProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Lightbox order: project 1 før, project 1 efter, project 2 før, ...
  const lightboxSlides = useMemo<AppLightboxSlide[]>(() => {
    const out: AppLightboxSlide[] = [];
    slides.forEach((slide, i) => {
      const [before] = galleryItemsToLightboxImages([{ image: uncropped(slide.beforeImage) }]);
      const [after] = galleryItemsToLightboxImages([{ image: uncropped(slide.afterImage) }]);
      const project = `Projekt ${i + 1} af ${slides.length}`;
      if (before) out.push({ ...before, title: `Før · ${project}` });
      if (after) out.push({ ...after, title: `Efter · ${project}` });
    });
    return out;
  }, [slides]);

  const openAt = (slideIdx: number, which: "before" | "after") => {
    setIndex(slideIdx * 2 + (which === "after" ? 1 : 0));
    setOpen(true);
  };

  return (
    <>
      <SwiperWrapper
        loop
        breakpoints={{
          0: {
            spaceBetween: 16,
            slidesPerView: "auto",
          },
          640: {
            spaceBetween: 16,
            slidesPerView: 2,
          },
          1024: {
            spaceBetween: 20,
            slidesPerView: 3,
          },
        }}
        buttonsClassName="right-6 sm:right-3 lg:right-4"
        swiperClassName="before-after-slider"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={slide._key || idx}>
            <BeforeAfterCard
              slide={slide}
              onOpen={(which) => openAt(idx, which)}
            />
          </SwiperSlide>
        ))}
      </SwiperWrapper>

      <AppLightbox
        open={open && lightboxSlides.length > 0}
        index={index}
        slides={lightboxSlides}
        onClose={() => setOpen(false)}
        onIndexChange={setIndex}
      />
    </>
  );
}
