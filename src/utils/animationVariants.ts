/**
 * Opacity for the "hidden" (pre-reveal) state.
 * Server HTML gets `var(--reveal-hidden-*, 1)`: without JS (crawlers, AI bots, readers)
 * the content is fully visible. An inline script in <head> adds `html.js`, which sets the
 * variables to 0 / 0.01, so in the browser the reveal animation works as before.
 */
export const revealHidden = (opacity: number): number | string => {
  if (opacity === 0) return "var(--reveal-hidden-0, 1)";
  if (opacity === 0.01) return "var(--reveal-hidden-001, 1)";
  return opacity;
};

export const fadeInAnimation = ({
  x = 0,
  y = 0,
  scale = 1,
  delay = 0,
  duration = 0.7,
  opacity = 0,
  exitslide = false,
}) => ({
  hidden: {
    opacity: revealHidden(opacity),
    transform: `translate3d(${x}px, ${y}px, 0) scale3d(${scale}, ${scale}, 1)`,
    willChange: "opacity, transform",
  },
  visible: {
    opacity: 1,
    transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)",
    transition: { duration, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    transform: exitslide
      ? `translate3d(${x}px, ${y}px, 0) scale3d(${scale}, ${scale}, 1)`
      : "translate3d(0, 0, 0) scale3d(1, 1, 1)",
    transition: { duration: 0.2, ease: [0.42, 0, 1, 1] as const },
  },
});

export const fadeInAnimationSafe = ({
  scale = 0.5,
  delay = 0,
  duration = 0.7,
  opacity = 0,
  y = 0,
  x = 0,
}) => ({
  hidden: {
      opacity: revealHidden(opacity),
      scale: scale,
      translateY: y,
      translateX: x,
  },
  visible: {
      scale: 1,
      opacity: 1,
      translateY: 0,
      translateX: 0,
      transition: { duration, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
      scale: scale,
      opacity: opacity,
      translateY: y,
      translateX: x,
      transition: { duration, ease: [0.42, 0, 1, 1] as const },
  },
});

export const headerVariants = {
  hidden: { opacity: revealHidden(0.01) },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: [0.42, 0, 1, 1] as const },
  },
};

export const burgerMenuVariants = {
  hidden: { x: 0, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    x: 0,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.42, 0, 1, 1] as const },
  },
};

export const burgerMenuButtonVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    scale: 0.5,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.42, 0, 1, 1] as const },
  },
};

export const listVariants = ({
  staggerChildren = 0.3,
  delayChildren = 0,
} = {}) => ({
  hidden: { opacity: revealHidden(0) },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const listItemVariantsLeft = {
  hidden: { opacity: revealHidden(0), x: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.7, ease: [0.42, 0, 1, 1] as const },
  },
};
