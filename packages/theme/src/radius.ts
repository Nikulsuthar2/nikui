/**
 * Radius presets selected via `data-shape` on `:root` (or `radius` prop on Button).
 * Default preset is `rounded`.
 */
export type ShapePreset = 'capsule' | 'rounded' | 'square' | 'sharp';

export const radiusPresets: Record<
  ShapePreset,
  { control: string; container: string }
> = {
  rounded: {
    control: '10px',
    container: '14px',
  },
  capsule: {
    control: '999px',
    container: '24px',
  },
  square: {
    control: '6px',
    container: '8px',
  },
  sharp: {
    control: '0px',
    container: '0px',
  },
} as const;

export const radius = {
  control: radiusPresets.rounded.control,
  container: radiusPresets.rounded.container,
  button: radiusPresets.capsule.control,
  input: '8px',
} as const;

export type RadiusToken = keyof typeof radius;
