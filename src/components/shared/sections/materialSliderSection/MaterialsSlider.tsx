"use client";
import { SwiperSlide } from "swiper/react";
import SwiperWrapper from "../../swiper/SwiperWrapper";
import { SanityImage } from "@/types/page";
import MaterialsCard from "./MaterialsCard";

interface MaterialsSliderProps {
  slides: Array<{
    _key?: string;
    image: SanityImage;
    title: string;
    description: string;
  }>;
}

export default function MaterialsSlider({ slides }: MaterialsSliderProps) {
  if (!slides || !slides?.length) return null;

  return (
    <SwiperWrapper
      loop
      breakpoints={{
        0: {
          spaceBetween: 16,
          slidesPerView: "auto",
        },
        1024: {
          spaceBetween: 36,
          slidesPerView: "auto",
        },
      }}
      swiperClassName="materials-slider"
      buttonsClassName="pr-8 sm:pr-0 sm:mr-12 lg:mr-20 xl:mr-32 2xl:mr-40"
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          <MaterialsCard slide={slide} />
        </SwiperSlide>
      ))}
    </SwiperWrapper>
  );
}
