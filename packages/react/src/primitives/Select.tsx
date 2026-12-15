import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ErrorText } from './Button';
import type { InputRadius, InputSize, InputVisualState } from './Input';
import './Input.css';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label: string;
  helperText?: string;
  errorText?: string;
  error?: boolean;
  disabled?: boolean;
  size?: InputSize;
  radius?: InputRadius;
  searchable?: boolean;
  defaultOpen?: boolean;
  forcedState?: InputVisualState;
  id?: string;
  className?: string;
}

function ChevronDownIcon() {
  return (
    <svg
      className="ui-select-chevron"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="ui-select-check"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 8.25 6.5 11.25 12.5 4.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option',
  label,
  helperText,
  errorText,
  error = false,
  disabled = false,
  size = 'md',
  radius,
  searchable = false,
  defaultOpen = false,
  forcedState,
  id,
  className = '',
}: SelectProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;
  const helperId = `${triggerId}-helper`;
  const errorId = `${triggerId}-error`;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlWrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const [isOpen, setIsOpen] = useState(defaultOpen && !disabled);
  const [query, setQuery] = useState('');
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const filteredOptions = useMemo(() => {
    if (!searchable || !query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, searchable, query]);

  const [highlightedIndex, setHighlightedIndex] = useState<number>(() => {
    const idx = options.findIndex((o) => o.value === selectedValue && !o.disabled);
    return idx >= 0 ? idx : options.findIndex((o) => !o.disabled);
  });

  const selectedOption = options.find((o) => o.value === selectedValue);

  const updateMenuPosition = () => {
    const wrap = controlWrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    setMenuPosition({
      top: rect.bottom + 4,
      left: rect.left,
      width: rect.width,
    });
  };

  const closeMenu = (returnFocus = false) => {
    setIsOpen(false);
    setQuery('');
    if (returnFocus) {
      triggerRef.current?.focus();
    }
  };

  const openMenu = () => {
    if (disabled) return;
    updateMenuPosition();
    setIsOpen(true);
    const idx = filteredOptions.findIndex(
      (o) => o.value === selectedValue && !o.disabled
    );
    setHighlightedIndex(
      idx >= 0 ? idx : filteredOptions.findIndex((o) => !o.disabled)
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    updateMenuPosition();
    if (searchable) {
      searchRef.current?.focus();
    }

    const handleScrollOrResize = () => updateMenuPosition();
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const inRoot = rootRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inRoot && !inMenu) {
        closeMenu(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen, searchable]);

  const selectOption = (opt: SelectOption) => {
    if (opt.disabled) return;
    if (!isControlled) {
      setInternalValue(opt.value);
    }
    onChange?.(opt.value);
    closeMenu(true);
  };

  const moveHighlight = (delta: 1 | -1) => {
    if (filteredOptions.length === 0) return;
    let next = highlightedIndex;
    for (let i = 0; i < filteredOptions.length; i++) {
      next = (next + delta + filteredOptions.length) % filteredOptions.length;
      if (!filteredOptions[next].disabled) {
        setHighlightedIndex(next);
        break;
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp'
      ) {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveHighlight(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveHighlight(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const opt = filteredOptions[highlightedIndex];
      if (opt && !opt.disabled) {
        selectOption(opt);
      }
    }
  };

  const activeDescendantId =
    isOpen && highlightedIndex >= 0 && filteredOptions[highlightedIndex]
      ? `${listboxId}-opt-${filteredOptions[highlightedIndex].value}`
      : undefined;

  const describedBy =
    error && errorText ? errorId : helperText ? helperId : undefined;

  const menuContent =
    isOpen && menuPosition ? (
      <div
        ref={menuRef}
        className="ui-select-menu ui-select-menu--portal"
        style={{
          top: `${menuPosition.top}px`,
          left: `${menuPosition.left}px`,
          width: `${menuPosition.width}px`,
        }}
        onKeyDown={handleKeyDown}
      >
        {searchable && (
          <div className="ui-select-search-wrap">
            <input
              ref={searchRef}
              type="text"
              className="ui-select-search"
              value={query}
              placeholder="Filter options..."
              aria-label={`Filter ${label}`}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlightedIndex(0);
              }}
            />
          </div>
        )}
        <ul
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="ui-select-listbox"
        >
          {filteredOptions.length === 0 ? (
            <li className="ui-select-empty">No matching options</li>
          ) : (
            filteredOptions.map((opt, idx) => {
              const isSelected = opt.value === selectedValue;
              const isHighlighted = idx === highlightedIndex;
              return (
                <li
                  key={opt.value}
                  id={`${listboxId}-opt-${opt.value}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={opt.disabled || undefined}
                  className="ui-select-option"
                  data-highlighted={isHighlighted ? 'true' : undefined}
                  data-disabled={opt.disabled ? 'true' : undefined}
                  onMouseEnter={() => !opt.disabled && setHighlightedIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectOption(opt);
                  }}
                >
                  <span>{opt.label}</span>
                  {isSelected && <CheckIcon />}
                </li>
              );
            })
          )}
        </ul>
      </div>
    ) : null;

  return (
    <div
      ref={rootRef}
      className={`ui-input-field ui-input-field--${size} ui-select-root ${className}`.trim()}
      data-disabled={disabled ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-radius={radius}
      data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
      onKeyDown={handleKeyDown}
    >
      <label htmlFor={triggerId} className="ui-input-label">
        {label}
      </label>

      <div ref={controlWrapRef} className="ui-input-control-wrap">
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          role="combobox"
          className="ui-select-trigger"
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-activedescendant={activeDescendantId}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          onClick={() => (isOpen ? closeMenu(false) : openMenu())}
        >
          <span
            className={`ui-select-value ${
              !selectedOption ? 'ui-select-placeholder' : ''
            }`.trim()}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDownIcon />
        </button>
      </div>

      {defaultOpen
        ? menuContent && (
            <div
              ref={menuRef}
              className="ui-select-menu"
              onKeyDown={handleKeyDown}
            >
              {menuContent.props.children}
            </div>
          )
        : typeof document !== 'undefined' && menuContent
        ? createPortal(menuContent, document.body)
        : null}

      {error && errorText ? (
        <ErrorText id={errorId}>{errorText}</ErrorText>
      ) : helperText ? (
        <span id={helperId} className="ui-input-helper">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
