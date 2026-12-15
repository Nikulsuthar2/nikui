/**
 * Spacing tokens on a 4px base grid.
 * Allowed steps only: 4, 8, 12, 16, 24, 32, 48.
 */
export const spacing = {
  4: '4px',
  8: '8px',
  12: '12px',
  16: '16px',
  24: '24px',
  32: '32px',
  48: '48px',
} as const;

export type SpacingStep = keyof typeof spacing;
