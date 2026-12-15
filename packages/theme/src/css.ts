import { lightColors, darkColors, type ThemeMode } from './colors.js';
import { fontFamily, fontSize, lineHeight, fontWeight } from './typography.js';
import { spacing } from './spacing.js';
import { radius } from './radius.js';
import { elevation } from './elevation.js';
import { motion } from './motion.js';

/**
 * Generates a flat dictionary of CSS custom properties for the given theme mode.
 */
export function generateCSSVariables(mode: ThemeMode = 'light'): Record<string, string> {
  const semantic = mode === 'dark' ? darkColors : lightColors;
  const elev = elevation[mode];
  const vars: Record<string, string> = {};

  for (const [role, value] of Object.entries(semantic)) {
    vars[`--ui-${role}`] = value;
  }

  vars['--ui-font-sans'] = fontFamily.sans;
  vars['--ui-font-mono'] = fontFamily.mono;
  for (const [step, value] of Object.entries(fontSize)) {
    vars[`--ui-font-size-${step}`] = value;
  }
  for (const [step, value] of Object.entries(lineHeight)) {
    vars[`--ui-line-height-${step}`] = value;
  }
  for (const [name, value] of Object.entries(fontWeight)) {
    vars[`--ui-font-weight-${name}`] = String(value);
  }

  for (const [step, value] of Object.entries(spacing)) {
    vars[`--ui-space-${step}`] = value;
  }

  vars['--radius-control'] = radius.control;
  vars['--radius-container'] = radius.container;
  vars['--ui-radius-button'] = radius.button;
  vars['--ui-radius-container'] = radius.container;
  vars['--ui-radius-input'] = radius.input;

  for (const level of [0, 1, 2] as const) {
    vars[`--ui-elevation-${level}-border`] = elev[level].border;
    vars[`--ui-elevation-${level}-shadow`] = elev[level].shadow;
  }

  for (const [name, value] of Object.entries(motion.duration)) {
    vars[`--ui-duration-${name}`] = value;
  }
  vars['--ui-ease-out'] = motion.easing.out;

  return vars;
}
