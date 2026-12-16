/**
 * Neutral palette from DESIGN.md
 */
export const neutral = {
  'bg-canvas': '#FFFFFF',
  'bg-subtle': '#F5F5F7',
  'bg-hover': '#E8E8ED',
  border: '#D2D2D7',
  'text-primary': '#1D1D1F',
  'text-secondary': '#6E6E73',
} as const;

/**
 * Accent palette (lighter blue, used sparingly for links, toggles, selected states, ghost buttons, focus)
 */
export const accent = {
  accent: '#0A84FF',
  'accent-subtle': '#E5F1FF',
} as const;

/**
 * Semantic status colors
 */
export const status = {
  danger: '#FF3B30',
  success: '#34C759',
} as const;

export interface SemanticColorTokens {
  'bg-canvas': string;
  'bg-subtle': string;
  'bg-hover': string;
  border: string;
  'text-primary': string;
  'text-secondary': string;
  accent: string;
  'accent-subtle': string;
  'focus-ring': string;
  danger: string;
  'danger-foreground': string;
  success: string;
  'primary-bg': string;
  'primary-text': string;
  'scrollbar-thumb': string;
  'scrollbar-thumb-hover': string;
  'scrollbar-track': string;
}

export const lightColors: SemanticColorTokens = {
  'bg-canvas': neutral['bg-canvas'],
  'bg-subtle': neutral['bg-subtle'],
  'bg-hover': neutral['bg-hover'],
  border: neutral.border,
  'text-primary': neutral['text-primary'],
  'text-secondary': neutral['text-secondary'],
  accent: accent.accent,
  'accent-subtle': accent['accent-subtle'],
  'focus-ring': 'rgba(10, 132, 255, 0.45)',
  danger: status.danger,
  'danger-foreground': '#FFFFFF',
  success: status.success,
  'primary-bg': neutral['text-primary'],
  'primary-text': '#FFFFFF',
  'scrollbar-thumb': 'rgba(0, 0, 0, 0.18)',
  'scrollbar-thumb-hover': 'rgba(0, 0, 0, 0.32)',
  'scrollbar-track': 'transparent',
} as const;

export const darkColors: SemanticColorTokens = {
  'bg-canvas': '#000000',
  'bg-subtle': '#1C1C1E',
  'bg-hover': '#2C2C2E',
  border: '#38383A',
  'text-primary': '#F5F5F7',
  'text-secondary': '#98989D',
  accent: accent.accent,
  'accent-subtle': 'rgba(10, 132, 255, 0.18)',
  'focus-ring': 'rgba(10, 132, 255, 0.45)',
  danger: status.danger,
  'danger-foreground': '#FFFFFF',
  success: status.success,
  'primary-bg': '#F5F5F7',
  'primary-text': '#000000',
  'scrollbar-thumb': 'rgba(255, 255, 255, 0.22)',
  'scrollbar-thumb-hover': 'rgba(255, 255, 255, 0.36)',
  'scrollbar-track': 'transparent',
} as const;

export const colors = {
  neutral,
  accent,
  status,
  light: lightColors,
  dark: darkColors,
} as const;

export type ThemeMode = 'light' | 'dark';
