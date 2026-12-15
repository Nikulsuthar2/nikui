import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ErrorText, HelperText } from './Primitives';
import type { InputRadius, InputSize } from './Input';
import type { SelectOption } from './Select';
import './Input.css';
import './Select.css';

export interface ComboboxProps {
  label: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  disabled?: boolean;
  size?: InputSize;
  radius?: InputRadius;
  id?: string;
  className?: string;
}

function CheckIcon() {
  return (
    <svg className="ui-select-check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.25 6.5 11.25 12.5 4.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Searchable combobox that allows selecting from options or entering free text.
 */
export function Combobox({
  label,
  options,
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Type or select...',
  helperText,
  error = false,
  errorText,
  disabled = false,
  size = 'md',
  radius,
  id,
  className = '',
}: ComboboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listboxId = `${inputId}-listbox`;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number; width: number } | null>(null);

  const filtered = useMemo(() => {
    const q = currentValue.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q));
  }, [options, currentValue]);

  const updatePos = () => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    setMenuPosition({ top: rect.bottom + 4, left: rect.left, width: rect.width });
  };

  useEffect(() => {
    if (!isOpen) return;
    updatePos();
    const onMove = () => updatePos();
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
    document.addEventListener('mousedown', onDocDown);
    return () => {
      window.removeEventListener('scroll', onMove, true);
      window.removeEventListener('resize', onMove);
      document.removeEventListener('mousedown', onDocDown);
    };
  }, [isOpen]);

  const commitValue = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        updatePos();
        setIsOpen(true);
        setHighlightedIndex(0);
      } else if (filtered.length > 0) {
        setHighlightedIndex((i) => (i + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen && filtered.length > 0) {
        setHighlightedIndex((i) => (i - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter' && isOpen) {
      e.preventDefault();
      const opt = filtered[highlightedIndex];
      if (opt && !opt.disabled) {
        commitValue(opt.label);
      }
      setIsOpen(false);
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const activeOpt = isOpen && filtered[highlightedIndex] ? `${listboxId}-opt-${filtered[highlightedIndex].value}` : undefined;
  const describedBy = error && errorText ? errorId : helperText ? helperId : undefined;

  return (
    <div
      ref={rootRef}
      className={`ui-input-field ui-input-field--${size} ui-select-root ${className}`.trim()}
      data-disabled={disabled ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-radius={radius}
    >
      <label htmlFor={inputId} className="ui-input-label">
        {label}
      </label>
      <div ref={wrapRef} className="ui-input-control-wrap">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          className="ui-input"
          value={currentValue}
          placeholder={placeholder}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={activeOpt}
          aria-autocomplete="list"
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          onFocus={() => {
            if (!disabled) {
              updatePos();
              setIsOpen(true);
            }
          }}
          onChange={(e) => {
            commitValue(e.target.value);
            if (!isOpen) {
              updatePos();
              setIsOpen(true);
            }
            setHighlightedIndex(0);
          }}
          onKeyDown={handleKeyDown}
        />
      </div>

      {isOpen &&
        menuPosition &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            className="ui-select-menu ui-select-menu--portal"
            style={{
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`,
              width: `${menuPosition.width}px`,
            }}
          >
            <ul id={listboxId} role="listbox" aria-label={label} className="ui-select-listbox">
              {filtered.length === 0 ? (
                <li className="ui-select-empty">Press Enter to use &quot;{currentValue}&quot;</li>
              ) : (
                filtered.map((opt, idx) => (
                  <li
                    key={opt.value}
                    id={`${listboxId}-opt-${opt.value}`}
                    role="option"
                    aria-selected={opt.label === currentValue}
                    aria-disabled={opt.disabled || undefined}
                    className="ui-select-option"
                    data-highlighted={idx === highlightedIndex ? 'true' : undefined}
                    data-disabled={opt.disabled ? 'true' : undefined}
                    onMouseEnter={() => !opt.disabled && setHighlightedIndex(idx)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      if (!opt.disabled) {
                        commitValue(opt.label);
                        setIsOpen(false);
                        inputRef.current?.focus();
                      }
                    }}
                  >
                    <span>{opt.label}</span>
                    {opt.label === currentValue && <CheckIcon />}
                  </li>
                ))
              )}
            </ul>
          </div>,
          document.body
        )}

      {error && errorText ? (
        <ErrorText id={errorId}>{errorText}</ErrorText>
      ) : helperText ? (
        <HelperText id={helperId}>{helperText}</HelperText>
      ) : null}
    </div>
  );
}
