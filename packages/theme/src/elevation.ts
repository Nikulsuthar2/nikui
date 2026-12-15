import { lightColors, darkColors, type ThemeMode } from './colors.js';

/**
 * Elevation tokens: 3 levels, defined as border + optional shadow token.
 * Borders before shadows: resting surfaces (levels 0 and 1) never use shadows.
 * Shadows are allowed only on floating layers (level 2: menus, dialogs).
 */
export interface ElevationLevel {
  border: string;
  shadow: string;
}

export const elevation = {
  light: {
    /** Level 0: flat / base surface */
    0: {
      border: `1px solid ${lightColors.border}`,
      shadow: 'none',
    },
    /** Level 1: raised / resting card surface */
    1: {
      border: `1px solid ${lightColors.border}`,
      shadow: 'none',
    },
    /** Level 2: floating layers (menus, dialogs, popovers) */
    2: {
      border: `1px solid ${lightColors.border}`,
      shadow: '0 4px 12px rgba(29, 29, 31, 0.08), 0 1px 2px rgba(29, 29, 31, 0.04)',
    },
  },
  dark: {
    /** Level 0: flat / base surface */
    0: {
      border: `1px solid ${darkColors.border}`,
      shadow: 'none',
    },
    /** Level 1: raised / resting card surface */
    1: {
      border: `1px solid ${darkColors.border}`,
      shadow: 'none',
    },
    /** Level 2: floating layers (menus, dialogs, popovers) */
    2: {
      border: `1px solid ${darkColors.border}`,
      shadow: '0 4px 16px rgba(0, 0, 0, 0.45), 0 1px 3px rgba(0, 0, 0, 0.3)',
    },
  },
} as const satisfies Record<ThemeMode, Record<0 | 1 | 2, ElevationLevel>>;

export type ElevationStep = 0 | 1 | 2;
