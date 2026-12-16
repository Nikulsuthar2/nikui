import React, { useEffect, useId, useRef, useState } from 'react';
import { Button } from './Button';
import { ErrorText, HelperText, Label } from './Primitives';
import type { InputRadius, InputSize } from './Input';
import { Select, type SelectOption } from './Select';
import './Input.css';
import './InputExtensions.css';

/* ==========================================================================
   SearchInput
   ========================================================================== */

export interface SearchInputProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  size?: InputSize;
  radius?: InputRadius;
  disabled?: boolean;
  className?: string;
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchInput({
  label,
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  placeholder = 'Search projects',
  size = 'md',
  radius,
  disabled = false,
  className = '',
}: SearchInputProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;

  const setVal = (next: string) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      className={`ui-input-field ui-input-field--${size} ui-input-field--has-leading ${
        current.length > 0 ? 'ui-input-field--has-trailing' : ''
      } ${className}`.trim()}
      data-disabled={disabled ? 'true' : undefined}
      data-radius={radius}
    >
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className="ui-input-control-wrap">
        <span className="ui-input-leading-icon">
          <SearchIcon />
        </span>
        <input
          ref={inputRef}
          id={id}
          type="search"
          role="searchbox"
          className="ui-input"
          aria-label={label ? undefined : 'Search'}
          value={current}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && current.length > 0) {
              e.preventDefault();
              setVal('');
            } else if (e.key === 'Enter') {
              onSubmit?.(current);
            }
          }}
        />
        {current.length > 0 && !disabled && (
          <button
            type="button"
            className="ui-input-trailing-btn"
            aria-label="Clear search"
            onClick={() => {
              setVal('');
              inputRef.current?.focus();
            }}
          >
            <ClearIcon />
          </button>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   PasswordInput
   ========================================================================== */

export interface PasswordInputProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  size?: InputSize;
  radius?: InputRadius;
  disabled?: boolean;
}

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M1.5 8s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4-6.5-4-6.5-4Z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 2l12 12M6.5 4.2A6.5 6.5 0 0 1 14.5 8a9.8 9.8 0 0 1-2 2.4M4.1 5.3A9.6 9.6 0 0 0 1.5 8s2.5 4 6.5 4a6.4 6.4 0 0 0 2.5-.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PasswordInput({
  label,
  value,
  defaultValue = '',
  onChange,
  placeholder,
  helperText,
  error = false,
  errorText,
  size = 'md',
  radius,
  disabled = false,
}: PasswordInputProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [visible, setVisible] = useState(false);
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;

  return (
    <div
      className={`ui-input-field ui-input-field--${size} ui-input-field--has-trailing`}
      data-disabled={disabled ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-radius={radius}
    >
      <Label htmlFor={id}>{label}</Label>
      <div className="ui-input-control-wrap">
        <input
          ref={inputRef}
          id={id}
          type={visible ? 'text' : 'password'}
          className="ui-input"
          value={current}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={error && errorText ? errorId : helperText ? helperId : undefined}
          onChange={(e) => {
            if (!isControlled) setInternal(e.target.value);
            onChange?.(e.target.value);
          }}
        />
        <button
          type="button"
          className="ui-input-trailing-btn"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => {
            setVisible((v) => !v);
            inputRef.current?.focus();
          }}
        >
          <EyeIcon open={visible} />
        </button>
      </div>
      {error && errorText ? (
        <ErrorText id={errorId}>{errorText}</ErrorText>
      ) : helperText ? (
        <HelperText id={helperId}>{helperText}</HelperText>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   NumberInput & RangeInput
   ========================================================================== */

export interface NumberInputProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  onChange?: (value: number) => void;
  variant?: 'stacked' | 'inline';
  size?: InputSize;
  radius?: InputRadius;
  disabled?: boolean;
  error?: boolean;
  errorText?: string;
}

export function NumberInput({
  label,
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision = 0,
  onChange,
  variant = 'stacked',
  size = 'md',
  radius,
  disabled = false,
  error = false,
  errorText,
}: NumberInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;
  const [text, setText] = useState(current.toFixed(precision));
  const [rangeError, setRangeError] = useState<string | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const repeatTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setText(current.toFixed(precision));
  }, [current, precision]);

  const commit = (rawNum: number) => {
    const rounded = Number(rawNum.toFixed(precision));
    const clamped = Math.min(max, Math.max(min, rounded));
    if (!isControlled) setInternal(clamped);
    setText(clamped.toFixed(precision));
    setRangeError(null);
    onChange?.(clamped);
  };

  const stepBy = (delta: number) => {
    if (disabled) return;
    commit(current + delta);
  };

  const stopHold = () => {
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    if (repeatTimerRef.current) window.clearInterval(repeatTimerRef.current);
    holdTimerRef.current = null;
    repeatTimerRef.current = null;
  };

  const startHold = (delta: number) => {
    stepBy(delta);
    stopHold();
    holdTimerRef.current = window.setTimeout(() => {
      repeatTimerRef.current = window.setInterval(() => {
        stepBy(delta);
      }, 80);
    }, 400);
  };

  const hasError = error || Boolean(rangeError);
  const displayedError = errorText ?? rangeError ?? undefined;

  const inputEl = (
    <div className="ui-input-control-wrap" style={{ flex: 1 }}>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        className="ui-input"
        value={text}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError && displayedError ? errorId : undefined}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => {
          const parsed = Number(text);
          if (Number.isNaN(parsed)) {
            setText(current.toFixed(precision));
            return;
          }
          if (parsed < min || parsed > max) {
            setRangeError(`Value must be between ${min} and ${max}.`);
          } else {
            commit(parsed);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            stepBy(step);
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            stepBy(-step);
          }
        }}
      />
      {variant === 'stacked' && (
        <div className="ui-number-steppers">
          <button
            type="button"
            className="ui-number-step-btn"
            aria-label="Increase"
            disabled={disabled || current >= max}
            onMouseDown={() => startHold(step)}
            onMouseUp={stopHold}
            onMouseLeave={stopHold}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M2 6.5 5 3.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="ui-number-step-btn"
            aria-label="Decrease"
            disabled={disabled || current <= min}
            onMouseDown={() => startHold(-step)}
            onMouseUp={stopHold}
            onMouseLeave={stopHold}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M2 3.5 5 6.5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`ui-input-field ui-input-field--${size} ${
        variant === 'stacked' ? 'ui-input-field--has-trailing' : ''
      }`}
      data-disabled={disabled ? 'true' : undefined}
      data-error={hasError ? 'true' : undefined}
      data-radius={radius}
    >
      {label && <Label htmlFor={id}>{label}</Label>}
      {variant === 'inline' ? (
        <div className="ui-number-inline-wrap">
          <Button
            variant="secondary"
            size="sm"
            aria-label="Decrease"
            disabled={disabled || current <= min}
            onClick={() => stepBy(-step)}
          >
            –
          </Button>
          {inputEl}
          <Button
            variant="secondary"
            size="sm"
            aria-label="Increase"
            disabled={disabled || current >= max}
            onClick={() => stepBy(step)}
          >
            +
          </Button>
        </div>
      ) : (
        inputEl
      )}
      {hasError && displayedError && <ErrorText id={errorId}>{displayedError}</ErrorText>}
    </div>
  );
}

export function RangeInput({
  label,
  minValue,
  maxValue,
  onChange,
}: {
  label: string;
  minValue: number;
  maxValue: number;
  onChange: (next: { min: number; max: number }) => void;
}) {
  const invalidOrder = minValue > maxValue;
  return (
    <div className="ui-input-field">
      <Label>{label}</Label>
      <div className="ui-range-row">
        <NumberInput
          value={minValue}
          onChange={(min) => onChange({ min, max: maxValue })}
        />
        <span className="ui-range-dash" aria-hidden="true">–</span>
        <NumberInput
          value={maxValue}
          error={invalidOrder}
          errorText={invalidOrder ? 'Max must be >= min.' : undefined}
          onChange={(max) => onChange({ min: minValue, max })}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   OTPInput
   ========================================================================== */

export interface OTPInputProps {
  label?: string;
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: boolean;
  errorText?: string;
  disabled?: boolean;
  radius?: InputRadius;
}

export function OTPInput({
  label = 'Verification code',
  length = 6,
  value,
  onChange,
  onComplete,
  error = false,
  errorText,
  disabled = false,
  radius,
}: OTPInputProps) {
  const safeLength = Math.min(8, Math.max(4, length));
  const [internal, setInternal] = useState('');
  const isControlled = value !== undefined;
  const current = (isControlled ? value : internal).slice(0, safeLength);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const errorId = useId();

  const update = (next: string) => {
    const clean = next.replace(/\s+/g, '').slice(0, safeLength);
    if (!isControlled) setInternal(clean);
    onChange?.(clean);
    if (clean.length === safeLength) onComplete?.(clean);
  };

  const chars = Array.from({ length: safeLength }, (_, i) => current[i] ?? '');

  return (
    <div className="ui-input-field" data-error={error ? 'true' : undefined} data-radius={radius}>
      <Label>{label}</Label>
      <div role="group" aria-label={label} className="ui-otp-row">
        {chars.map((char, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            className="ui-otp-box"
            value={char}
            disabled={disabled}
            aria-label={`Digit ${idx + 1} of ${safeLength}`}
            aria-invalid={error || undefined}
            aria-describedby={error && errorText ? errorId : undefined}
            onChange={(e) => {
              const val = e.target.value.slice(-1);
              const nextArr = [...chars];
              nextArr[idx] = val;
              update(nextArr.join(''));
              if (val && idx < safeLength - 1) {
                inputRefs.current[idx + 1]?.focus();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !chars[idx] && idx > 0) {
                e.preventDefault();
                const nextArr = [...chars];
                nextArr[idx - 1] = '';
                update(nextArr.join(''));
                inputRefs.current[idx - 1]?.focus();
              } else if (e.key === 'ArrowLeft' && idx > 0) {
                e.preventDefault();
                inputRefs.current[idx - 1]?.focus();
              } else if (e.key === 'ArrowRight' && idx < safeLength - 1) {
                e.preventDefault();
                inputRefs.current[idx + 1]?.focus();
              }
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData.getData('text').trim().slice(0, safeLength);
              update(pasted);
              const targetIdx = Math.min(pasted.length, safeLength - 1);
              inputRefs.current[targetIdx]?.focus();
            }}
          />
        ))}
      </div>
      {error && errorText && <ErrorText id={errorId}>{errorText}</ErrorText>}
    </div>
  );
}

/* ==========================================================================
   PhoneInput
   ========================================================================== */

const COUNTRY_CODES: SelectOption[] = [
  { value: '+1', label: 'US +1' },
  { value: '+44', label: 'UK +44' },
  { value: '+91', label: 'IN +91' },
  { value: '+49', label: 'DE +49' },
  { value: '+65', label: 'SG +65' },
];

export interface PhoneInputProps {
  label: string;
  countryCode?: string;
  onCountryCodeChange?: (code: string) => void;
  value?: string;
  onChange?: (number: string) => void;
  error?: boolean;
  errorText?: string;
  disabled?: boolean;
  radius?: InputRadius;
}

export function PhoneInput({
  label,
  countryCode = '+1',
  onCountryCodeChange,
  value,
  onChange,
  error = false,
  errorText,
  disabled = false,
  radius,
}: PhoneInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [code, setCode] = useState(countryCode);
  const [num, setNum] = useState(value ?? '');

  return (
    <div
      className="ui-input-field"
      data-disabled={disabled ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-radius={radius}
    >
      <Label htmlFor={id}>{label}</Label>
      <div className="ui-phone-row">
        <div className="ui-phone-code">
          <Select
            label=""
            options={COUNTRY_CODES}
            value={onCountryCodeChange ? countryCode : code}
            onChange={(next) => {
              setCode(next);
              onCountryCodeChange?.(next);
            }}
            disabled={disabled}
          />
        </div>
        <div className="ui-input-field ui-input-field--md ui-phone-number">
          <div className="ui-input-control-wrap">
            <input
              id={id}
              type="tel"
              className="ui-input"
              placeholder="(415) 555-0142"
              value={value !== undefined ? value : num}
              disabled={disabled}
              aria-invalid={error || undefined}
              aria-describedby={error && errorText ? errorId : undefined}
              onChange={(e) => {
                setNum(e.target.value);
                onChange?.(e.target.value);
              }}
            />
          </div>
        </div>
      </div>
      {error && errorText && <ErrorText id={errorId}>{errorText}</ErrorText>}
    </div>
  );
}
