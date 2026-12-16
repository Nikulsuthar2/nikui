import React, { useEffect, useRef, useState } from 'react';
import { Input } from '../primitives/Input';
import { Label } from '../primitives/Primitives';
import { Slider } from './AdvancedControls';
import { Popover } from './Overlays';
import './ColorPicker.css';

export interface ColorPickerProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  presets?: string[];
  showAlpha?: boolean;
  format?: 'hex' | 'rgb' | 'hsl';
}

const DEFAULT_PRESETS = [
  '#1D1D1F',
  '#6E6E73',
  '#0A84FF',
  '#34C759',
  '#FF3B30',
  '#F5F5F7',
  '#E5F1FF',
  '#FFFFFF',
];

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : Math.round((d / max) * 100);
  const v = Math.round(max * 100);
  return [h, s, v];
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

function rgbToHex(r: number, g: number, b: number) {
  return (
    '#' +
    [r, g, b]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function ColorPicker({
  label,
  value,
  defaultValue = '#0A84FF',
  onChange,
  presets = DEFAULT_PRESETS,
  showAlpha = false,
  format = 'hex',
}: ColorPickerProps) {
  const isControlled = value !== undefined;
  const [internalHex, setInternalHex] = useState(defaultValue);
  const currentHex = isControlled ? value : internalHex;

  const initialRgb = hexToRgb(currentHex) ?? [10, 132, 255];
  const initialHsv = rgbToHsv(...initialRgb);

  const [hsv, setHsv] = useState<[number, number, number]>(initialHsv);
  const [alpha, setAlpha] = useState(100);
  const [hexDraft, setHexDraft] = useState(currentHex.toUpperCase());
  const areaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rgb = hexToRgb(currentHex);
    if (rgb) {
      setHsv(rgbToHsv(...rgb));
      setHexDraft(currentHex.toUpperCase());
    }
  }, [currentHex]);

  const commitHsv = (nextHsv: [number, number, number]) => {
    setHsv(nextHsv);
    const [r, g, b] = hsvToRgb(...nextHsv);
    const nextHex = rgbToHex(r, g, b);
    setHexDraft(nextHex);
    if (!isControlled) setInternalHex(nextHex);
    onChange?.(nextHex);
  };

  const updateFromPointer = (clientX: number, clientY: number) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = clamp(Math.round(((clientX - rect.left) / rect.width) * 100), 0, 100);
    const v = clamp(Math.round((1 - (clientY - rect.top) / rect.height) * 100), 0, 100);
    commitHsv([hsv[0], s, v]);
  };

  const [r, g, b] = hsvToRgb(...hsv);
  const formattedLabel =
    format === 'rgb'
      ? `rgb(${r}, ${g}, ${b})`
      : format === 'hsl'
      ? `hsl(${hsv[0]}, ${hsv[1]}%, ${hsv[2]}%)`
      : currentHex.toUpperCase();

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 'var(--ui-space-4)' }}>
      {label && <Label>{label}</Label>}
      <Popover
        trigger={
          <button type="button" className="ui-color-trigger" aria-label={label ?? 'Choose color'}>
            <span
              className="ui-color-swatch-preview"
              style={{ backgroundColor: currentHex, opacity: alpha / 100 }}
            />
            <span>{formattedLabel}</span>
          </button>
        }
      >
        <div className="ui-color-popover">
          <div
            ref={areaRef}
            role="slider"
            tabIndex={0}
            aria-label="Saturation and brightness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={hsv[1]}
            aria-valuetext={`Saturation ${hsv[1]}%, Brightness ${hsv[2]}%`}
            className="ui-color-area"
            style={{ backgroundColor: `hsl(${hsv[0]}, 100%, 50%)` }}
            onMouseDown={(e) => {
              updateFromPointer(e.clientX, e.clientY);
              const onMove = (ev: MouseEvent) => updateFromPointer(ev.clientX, ev.clientY);
              const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
              };
              window.addEventListener('mousemove', onMove);
              window.addEventListener('mouseup', onUp);
            }}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 10 : 1;
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                commitHsv([hsv[0], clamp(hsv[1] + step, 0, 100), hsv[2]]);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                commitHsv([hsv[0], clamp(hsv[1] - step, 0, 100), hsv[2]]);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                commitHsv([hsv[0], hsv[1], clamp(hsv[2] + step, 0, 100)]);
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                commitHsv([hsv[0], hsv[1], clamp(hsv[2] - step, 0, 100)]);
              }
            }}
          >
            <div className="ui-color-area-sat" />
            <div className="ui-color-area-val" />
            <span
              className="ui-color-thumb"
              style={{ left: `${hsv[1]}%`, top: `${100 - hsv[2]}%` }}
            />
          </div>

          <div className="ui-color-hue">
            <Slider
              label="Hue"
              min={0}
              max={360}
              value={hsv[0]}
              onChange={(h) => commitHsv([h, hsv[1], hsv[2]])}
            />
          </div>

          {showAlpha && (
            <Slider
              label="Alpha (%)"
              min={0}
              max={100}
              value={alpha}
              onChange={setAlpha}
            />
          )}

          <Input
            label="Hex"
            value={hexDraft}
            onChange={(e) => {
              const next = e.target.value;
              setHexDraft(next);
              const parsed = hexToRgb(next);
              if (parsed) {
                setHsv(rgbToHsv(...parsed));
                const normalized = rgbToHex(...parsed);
                if (!isControlled) setInternalHex(normalized);
                onChange?.(normalized);
              }
            }}
          />

          <div className="ui-color-presets">
            {presets.slice(0, 8).map((preset) => (
              <button
                key={preset}
                type="button"
                className="ui-color-preset-btn"
                style={{ backgroundColor: preset }}
                aria-label={`Select preset ${preset}`}
                onClick={() => {
                  const parsed = hexToRgb(preset);
                  if (parsed) {
                    setHsv(rgbToHsv(...parsed));
                    setHexDraft(preset.toUpperCase());
                    if (!isControlled) setInternalHex(preset.toUpperCase());
                    onChange?.(preset.toUpperCase());
                  }
                }}
              />
            ))}
          </div>
        </div>
      </Popover>
    </div>
  );
}
