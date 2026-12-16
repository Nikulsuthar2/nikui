import React, { useMemo, useRef, useState } from 'react';
import { Button } from '../primitives/Button';
import './Calendar.css';

export interface DateRangeValue {
  start: Date | null;
  end: Date | null;
}

export interface CalendarProps {
  mode?: 'single' | 'range';
  value?: Date | DateRangeValue | null;
  onChange?: (value: any) => void;
  disabledDates?: Date[];
  minDate?: Date;
  maxDate?: Date;
  weekStartsOn?: 0 | 1;
  className?: string;
}

const WEEKDAYS_SUN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const WEEKDAYS_MON = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function sameDay(a?: Date | null, b?: Date | null) {
  return (
    Boolean(a && b) &&
    a!.getFullYear() === b!.getFullYear() &&
    a!.getMonth() === b!.getMonth() &&
    a!.getDate() === b!.getDate()
  );
}

export function Calendar({
  mode = 'single',
  value,
  onChange,
  disabledDates = [],
  minDate,
  maxDate,
  weekStartsOn = 0,
  className = '',
}: CalendarProps) {
  const today = startOfDay(new Date());
  const initialDate =
    mode === 'single'
      ? (value as Date | null) ?? today
      : (value as DateRangeValue | null)?.start ?? today;

  const [viewMonth, setViewMonth] = useState(
    new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );
  const [focusedDate, setFocusedDate] = useState<Date>(startOfDay(initialDate));
  const dayRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const weekdays = weekStartsOn === 1 ? WEEKDAYS_MON : WEEKDAYS_SUN;

  const cells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const rawFirstDay = new Date(year, month, 1).getDay();
    const leading = weekStartsOn === 1 ? (rawFirstDay + 6) % 7 : rawFirstDay;
    const totalDays = new Date(year, month + 1, 0).getDate();
    const list: Array<Date | null> = Array.from({ length: leading }, () => null);
    for (let d = 1; d <= totalDays; d++) {
      list.push(new Date(year, month, d));
    }
    return list;
  }, [viewMonth, weekStartsOn]);

  const isDisabled = (d: Date) => {
    const day = startOfDay(d);
    if (minDate && day < startOfDay(minDate)) return true;
    if (maxDate && day > startOfDay(maxDate)) return true;
    return disabledDates.some((dd) => sameDay(dd, day));
  };

  const selectDate = (d: Date) => {
    if (isDisabled(d)) return;
    if (mode === 'single') {
      onChange?.(d);
      return;
    }
    const range = (value as DateRangeValue | null) ?? { start: null, end: null };
    if (!range.start || (range.start && range.end)) {
      onChange?.({ start: d, end: null });
    } else if (d >= range.start) {
      onChange?.({ start: range.start, end: d });
    } else {
      onChange?.({ start: d, end: null });
    }
  };

  const focusDay = (next: Date) => {
    const clean = startOfDay(next);
    setFocusedDate(clean);
    if (
      clean.getFullYear() !== viewMonth.getFullYear() ||
      clean.getMonth() !== viewMonth.getMonth()
    ) {
      setViewMonth(new Date(clean.getFullYear(), clean.getMonth(), 1));
    }
    window.requestAnimationFrame(() => {
      dayRefs.current[clean.toISOString()]?.focus();
    });
  };

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, d: Date) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 7));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      focusDay(new Date(d.getFullYear(), d.getMonth() + 1, d.getDate()));
    } else if (e.key === 'Home') {
      e.preventDefault();
      const offset = weekStartsOn === 1 ? (d.getDay() + 6) % 7 : d.getDay();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() - offset));
    } else if (e.key === 'End') {
      e.preventDefault();
      const offset = weekStartsOn === 1 ? (d.getDay() + 6) % 7 : d.getDay();
      focusDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + (6 - offset)));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectDate(d);
    }
  };

  const monthHeading = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={`ui-cal ${className}`.trim()} role="application" aria-label={monthHeading}>
      <div className="ui-cal__header">
        <Button
          variant="ghost"
          size="sm"
          aria-label="Previous month"
          onClick={() =>
            setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
          }
        >
          ‹
        </Button>
        <h3 className="ui-cal__heading">{monthHeading}</h3>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Next month"
          onClick={() =>
            setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
          }
        >
          ›
        </Button>
      </div>

      <div className="ui-cal__grid" role="grid">
        {weekdays.map((w) => (
          <span key={w} className="ui-cal__weekday" role="columnheader">
            {w}
          </span>
        ))}
        {cells.map((d, idx) => {
          if (!d) return <span key={`empty-${idx}`} />;
          const disabled = isDisabled(d);
          const isSelected =
            mode === 'single'
              ? sameDay(d, value as Date | null)
              : sameDay(d, (value as DateRangeValue | null)?.start) ||
                sameDay(d, (value as DateRangeValue | null)?.end);
          const rangeVal = mode === 'range' ? (value as DateRangeValue | null) : null;
          const inRange = Boolean(
            rangeVal?.start && rangeVal?.end && d > rangeVal.start && d < rangeVal.end
          );

          return (
            <button
              key={d.toISOString()}
              ref={(el) => {
                dayRefs.current[d.toISOString()] = el;
              }}
              type="button"
              disabled={disabled}
              tabIndex={sameDay(d, focusedDate) ? 0 : -1}
              className="ui-cal__day"
              data-today={sameDay(d, today) ? 'true' : undefined}
              data-selected={isSelected ? 'true' : undefined}
              data-in-range={inRange ? 'true' : undefined}
              aria-selected={isSelected}
              aria-label={d.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
              onClick={() => {
                setFocusedDate(d);
                selectDate(d);
              }}
              onKeyDown={(e) => handleDayKeyDown(e, d)}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
