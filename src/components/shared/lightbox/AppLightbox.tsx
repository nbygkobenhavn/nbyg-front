"use client";

import * as React from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";

import type { LightboxExternalProps, Slide } from "yet-another-react-lightbox";
import { acquireDocumentScrollLock } from "./documentScrollLock";

export type AppLightboxSlide = {
  src: string;
  alt?: string;
  /** Optional caption shown over the slide, e.g. "Før" / "Efter" */
  title?: string;
  width?: number;
  height?: number;
};

export type AppLightboxProps = {
  open: boolean;
  /** Current slide index (controlled) */
  index: number;
  slides: AppLightboxSlide[];
  onClose: () => void;
  /** Called when the user changes slide inside the lightbox (swipe, keyboard, UI) */
  onIndexChange?: (index: number) => void;
};

type LightboxSlotStyles = NonNullable<LightboxExternalProps["styles"]>;

const yarlRootStyle = {
  "--yarl__color_backdrop": "rgba(8, 8, 8, 0.94)",
  "--yarl__color_button": "rgba(255, 255, 255, 0.88)",
  "--yarl__color_button_active": "#ffffff",
  "--yarl__toolbar_padding": "12px",
  "--yarl__navigation_button_padding": "20px 14px",
} as LightboxSlotStyles["root"];

export default function AppLightbox({
  open,
  index,
  slides,
  onClose,
  onIndexChange,
}: AppLightboxProps) {
  React.useEffect(() => {
    if (!open) return;
    const release = acquireDocumentScrollLock();
    return release;
  }, [open]);

  const prepared = React.useMemo((): Slide[] => {
    return slides.map((s) => {
      const base: Slide = {
        src: s.src,
        alt: s.alt,
        ...(s.title ? { title: s.title } : {}),
      };
      if (s.width != null && s.height != null) {
        return { ...base, width: s.width, height: s.height };
      }
      return base;
    });
  }, [slides]);

  const plugins = React.useMemo(() => {
    const list = [Zoom];
    if (slides.length > 1) {
      list.push(Thumbnails);
    }
    if (slides.some((s) => s.title)) {
      list.push(Captions);
    }
    return list;
  }, [slides]);

  if (slides.length === 0) {
    return null;
  }

  const safeIndex = Math.min(Math.max(0, index), slides.length - 1);

  return (
    <Lightbox
      open={open}
      close={onClose}
      index={safeIndex}
      slides={prepared}
      plugins={plugins}
      carousel={{
        finite: slides.length <= 1,
        imageFit: "contain",
        padding: "12px",
        spacing: 0,
        preload: 2,
      }}
      animation={{ fade: 160, swipe: 320 }}
      /* Библиотека: padding-right на body + все fixed — при нашем layout/html-скролле даёт джиттер; см. documentScrollLock + scrollbar-gutter */
      noScroll={{ disabled: true }}
      styles={{
        root: yarlRootStyle,
      }}
      on={{
        view: ({ index: i }) => onIndexChange?.(i),
      }}
    />
  );
}
