/**
 * Motion Graphics System & Timing Tokens for Midnight Cafe (کافه نیمه‌شب)
 * Complies strictly with Section 9 non-linear cinematic motion specifications.
 */

export const EASINGS = {
  easeOut: [0.16, 1, 0.3, 1], // Crisp entrance deceleration
  easeIn: [0.7, 0, 0.84, 0], // Smooth exit acceleration
  easeInOut: [0.65, 0, 0.35, 1], // Elegant key state transitions
  springTactile: { type: 'spring', stiffness: 380, damping: 26 },
  springGentle: { type: 'spring', stiffness: 220, damping: 20 },
  springBouncy: { type: 'spring', stiffness: 450, damping: 18 }
};

export const DURATIONS = {
  hover: 0.15, // 150ms
  press: 0.11, // 110ms
  uiEnter: 0.28, // 280ms
  uiExit: 0.20, // 200ms
  pageTransition: 0.45, // 450ms
  cinematic: 0.80, // 800ms
  ambientSlow: 12, // 12s
  ambientBreathe: 3.8 // 3.8s
};

export const FADE_UP_VARIANTS = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATIONS.uiEnter, ease: EASINGS.easeOut } },
  exit: { opacity: 0, y: -12, transition: { duration: DURATIONS.uiExit, ease: EASINGS.easeIn } }
};

export const MODAL_VARIANTS = {
  initial: { opacity: 0, scale: 0.94, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { duration: DURATIONS.uiEnter, ease: EASINGS.easeOut } },
  exit: { opacity: 0, scale: 0.96, y: 15, transition: { duration: DURATIONS.uiExit, ease: EASINGS.easeIn } }
};

export const STAGGER_CONTAINER = {
  animate: {
    transition: {
      staggerChildren: 0.06
    }
  }
};
