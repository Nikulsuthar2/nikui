import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Button } from '../primitives/Button';
import { Input } from '../primitives/Input';
import { ErrorText } from '../primitives/Primitives';
import { Kbd, Progress } from '../primitives/Utilities';
import { Dialog } from './Dialog';
import { ListItem, ListView } from './ListView';
import { Popover } from './Overlays';
import './AdvancedControls.css';

/* ==========================================================================
   Slider
   ========================================================================== */

export interface SliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
}

export function Slider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  onChange,
}: SliderProps) {
  const id = useId();
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;
  const pct = ((current - min) / (max - min)) * 100;

  return (
    <div className="ui-slider-wrap">
      <div className="ui-slider-header">
        <label htmlFor={id}>{label}</label>
        <span>{current}</span>
      </div>
      <div className="ui-slider-track-wrap">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={current}
          className="ui-slider"
          style={{
            background: `linear-gradient(to right, var(--ui-accent) ${pct}%, var(--ui-bg-subtle) ${pct}%)`,
          }}
          onChange={(e) => {
            const next = Number(e.target.value);
            if (!isControlled) setInternal(next);
            onChange?.(next);
          }}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   FileUpload
   ========================================================================== */

export interface UploadedFileItem {
  id: string;
  name: string;
  sizeLabel: string;
  progress: number;
  errorText?: string;
}

export interface FileUploadProps {
  label?: string;
  files: UploadedFileItem[];
  onFilesSelected: (files: FileList) => void;
  onRemove?: (id: string) => void;
}

export function FileUpload({
  label = 'Drop files here or click to upload',
  files,
  onFilesSelected,
  onRemove,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-12)' }}>
      <div
        role="button"
        tabIndex={0}
        className="ui-dropzone"
        data-dragging={dragging ? 'true' : undefined}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files.length > 0) {
            onFilesSelected(e.dataTransfer.files);
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => e.target.files && onFilesSelected(e.target.files)}
        />
        <span>{label}</span>
      </div>

      {files.length > 0 && (
        <ListView density="compact">
          {files.map((f) => (
            <ListItem
              key={f.id}
              title={f.name}
              description={
                f.errorText ? (
                  <ErrorText>{f.errorText}</ErrorText>
                ) : (
                  <Progress value={f.progress} label={`${f.name} upload progress`} />
                )
              }
              meta={f.sizeLabel}
              actions={
                onRemove ? (
                  <Button variant="ghost" size="sm" onClick={() => onRemove(f.id)}>
                    Remove
                  </Button>
                ) : undefined
              }
            />
          ))}
        </ListView>
      )}
    </div>
  );
}

/* ==========================================================================
   DatePicker & DateRangePicker
   ========================================================================== */

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function buildMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = Array.from({ length: firstDay }, () => null);
  for (let d = 1; d <= totalDays; d++) {
    cells.push(new Date(year, month, d));
  }
  return cells;
}

function sameDay(a?: Date | null, b?: Date | null) {
  return (
    Boolean(a && b) &&
    a!.getFullYear() === b!.getFullYear() &&
    a!.getMonth() === b!.getMonth() &&
    a!.getDate() === b!.getDate()
  );
}

export function DatePicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: Date | null;
  onChange: (date: Date) => void;
}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(value ?? today);
  const [open, setOpen] = useState(false);

  const days = buildMonthDays(viewDate.getFullYear(), viewDate.getMonth());
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button variant="secondary" aria-label={label}>
          {value ? value.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : label}
        </Button>
      }
    >
      <div
        className="ui-calendar"
        onKeyDown={(e) => {
          if (e.key === 'PageUp') {
            e.preventDefault();
            setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
          } else if (e.key === 'PageDown') {
            e.preventDefault();
            setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
          }
        }}
      >
        <div className="ui-calendar__header">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Previous month"
            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
          >
            ‹
          </Button>
          <span>{monthLabel}</span>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Next month"
            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
          >
            ›
          </Button>
        </div>
        <div className="ui-calendar__grid">
          {WEEKDAYS.map((w) => (
            <span key={w} className="ui-calendar__weekday">{w}</span>
          ))}
          {days.map((d, idx) =>
            d ? (
              <button
                key={d.toISOString()}
                type="button"
                className="ui-calendar__day"
                data-today={sameDay(d, today) ? 'true' : undefined}
                data-selected={sameDay(d, value) ? 'true' : undefined}
                onClick={() => {
                  onChange(d);
                  setOpen(false);
                }}
              >
                {d.getDate()}
              </button>
            ) : (
              <span key={`empty-${idx}`} />
            )
          )}
        </div>
      </div>
    </Popover>
  );
}

export function DateRangePicker({
  label,
  start,
  end,
  onChange,
}: {
  label: string;
  start?: Date | null;
  end?: Date | null;
  onChange: (range: { start: Date; end: Date | null }) => void;
}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(start ?? today);
  const [open, setOpen] = useState(false);

  const days = buildMonthDays(viewDate.getFullYear(), viewDate.getMonth());
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const format = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger={
        <Button variant="secondary" aria-label={label}>
          {start && end ? `${format(start)} – ${format(end)}` : start ? `${format(start)} – ...` : label}
        </Button>
      }
    >
      <div className="ui-calendar">
        <div className="ui-calendar__header">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Previous month"
            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
          >
            ‹
          </Button>
          <span>{monthLabel}</span>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Next month"
            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
          >
            ›
          </Button>
        </div>
        <div className="ui-calendar__grid">
          {WEEKDAYS.map((w) => (
            <span key={w} className="ui-calendar__weekday">{w}</span>
          ))}
          {days.map((d, idx) => {
            if (!d) return <span key={`empty-${idx}`} />;
            const isSel = sameDay(d, start) || sameDay(d, end);
            const inRange = Boolean(start && end && d > start && d < end);
            return (
              <button
                key={d.toISOString()}
                type="button"
                className="ui-calendar__day"
                data-today={sameDay(d, today) ? 'true' : undefined}
                data-selected={isSel ? 'true' : undefined}
                data-in-range={inRange ? 'true' : undefined}
                onClick={() => {
                  if (!start || (start && end)) {
                    onChange({ start: d, end: null });
                  } else if (d >= start) {
                    onChange({ start, end: d });
                    setOpen(false);
                  } else {
                    onChange({ start: d, end: null });
                  }
                }}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    </Popover>
  );
}

/* ==========================================================================
   Chart wrapper (BarChart)
   ========================================================================== */

export interface ChartDatum {
  label: string;
  primary: number;
  secondary?: number;
}

export function BarChart({ data }: { data: ChartDatum[] }) {
  const [hovered, setHovered] = useState<ChartDatum | null>(null);
  const maxVal = Math.max(...data.map((d) => Math.max(d.primary, d.secondary ?? 0)), 1);

  return (
    <div className="ui-chart">
      {hovered && (
        <div className="ui-chart-tooltip">
          {hovered.label}: {hovered.primary}
          {hovered.secondary !== undefined ? ` / ${hovered.secondary}` : ''}
        </div>
      )}
      <svg viewBox="0 0 420 160" width="100%" height="160" role="img" aria-label="Bar chart">
        {[40, 80, 120].map((y) => (
          <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="var(--ui-border)" strokeWidth="1" />
        ))}
        {data.map((d, idx) => {
          const x = 16 + idx * (388 / data.length);
          const h1 = (d.primary / maxVal) * 110;
          const h2 = d.secondary ? (d.secondary / maxVal) * 110 : 0;
          return (
            <g
              key={d.label}
              onMouseEnter={() => setHovered(d)}
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x={x}
                y={130 - h1}
                width="16"
                height={h1}
                rx="3"
                fill="var(--ui-accent)"
              />
              {d.secondary !== undefined && (
                <rect
                  x={x + 20}
                  y={130 - h2}
                  width="16"
                  height={h2}
                  rx="3"
                  fill="var(--ui-text-secondary)"
                  opacity="0.35"
                />
              )}
              <text
                x={x + (d.secondary !== undefined ? 18 : 8)}
                y="150"
                textAnchor="middle"
                fontSize="11"
                fill="var(--ui-text-secondary)"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ==========================================================================
   CommandPalette
   ========================================================================== */

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  commands,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: CommandItem[];
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery('');
        onOpenChange(next);
      }}
      title="Command palette"
      description="Jump to any page or action (Cmd+K / Ctrl+K)."
      size="md"
    >
      <Input
        label="Search commands"
        placeholder="Type a command..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        clearable
      />
      <ListView density="compact">
        {filtered.map((cmd) => (
          <ListItem
            key={cmd.id}
            title={cmd.label}
            meta={cmd.shortcut ? <Kbd>{cmd.shortcut}</Kbd> : undefined}
            onClick={() => {
              cmd.onSelect();
              onOpenChange(false);
              setQuery('');
            }}
          />
        ))}
      </ListView>
    </Dialog>
  );
}
