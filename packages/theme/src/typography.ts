/**
 * Typography tokens from DESIGN.md Section 2:
 * - Scale: 12, 13, 14, 16, 18, 20, 24, 32 (px)
 * - Weights: 400, 500, 600 only
 */
export const fontFamily = {
  sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
} as const;

export const fontSize = {
  12: '12px',
  13: '13px',
  14: '14px',
  16: '16px',
  18: '18px',
  20: '20px',
  24: '24px',
  32: '32px',
} as const;

export const lineHeight = {
  12: '16px',
  13: '18px',
  14: '20px',
  16: '24px',
  18: '24px',
  20: '28px',
  24: '32px',
  32: '40px',
} as const;

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
} as const;

export const typography = {
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
} as const;

export type FontSizeStep = keyof typeof fontSize;
export type FontWeightName = keyof typeof fontWeight;
