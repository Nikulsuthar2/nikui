/**
 * Motion tokens:
 * Animations last 120–200ms, use ease-out, and only confirm a state change.
 */
export const motion = {
  duration: {
    fast: '120ms',
    normal: '160ms',
    slow: '200ms',
  },
  easing: {
    out: 'cubic-bezier(0, 0, 0.2, 1)',
  },
} as const;

export type MotionDuration = keyof typeof motion.duration;
export type MotionEasing = keyof typeof motion.easing;
