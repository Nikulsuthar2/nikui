import React, { useId, useRef, useState } from 'react';
import { ErrorText } from './Button';
import './Input.css';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputRadius = 'capsule' | 'rounded' | 'square' | 'sharp';
export type InputVisualState = 'default' | 'hover' | 'focus-visible';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label associated with the input via `htmlFor` and `id`. */
  label: string;
  /** Optional helper text rendered below the field when not in error. */
  helperText?: string;
  /** Marks the field invalid (`aria-invalid="true"` + danger border). */
  error?: boolean;
  /** Error message rendered in `<ErrorText>` below the field when `error` is true. */
  errorText?: string;
  /** Size step on the 4px grid (`md` >= 36px, font size >= 14px). */
  size?: InputSize;
  /** Overrides the root `data-shape` radius preset for this input instance only. */
  radius?: InputRadius;
  /** Shows an inside-right clear button when non-empty and editable; Escape also clears. */
  clearable?: boolean;
  /** Accessible label for the clear button (defaults to `Clear <label>`). */
  clearLabel?: string;
  /** Forces a visual state for documentation/inspection purposes. */
  forcedState?: InputVisualState;
}

function ClearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5l7 7M11.5 4.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error = false,
      errorText,
      size = 'md',
      radius,
      disabled = false,
      readOnly = false,
      clearable = false,
      clearLabel,
      forcedState,
      value,
      defaultValue,
      onChange,
      onKeyDown,
      id,
      className = '',
      ...props
    },
    forwardedRef
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;
    const innerRef = useRef<HTMLInputElement | null>(null);

    const isControlled = value !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState<string>(
      defaultValue !== undefined ? String(defaultValue) : ''
    );

    const currentValue = isControlled ? String(value) : uncontrolledValue;
    const showClear = clearable && currentValue.length > 0 && !disabled && !readOnly;

    const setRef = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const triggerClear = () => {
      if (!isControlled) {
        setUncontrolledValue('');
      }
      if (innerRef.current) {
        innerRef.current.value = '';
        const syntheticEvent = {
          target: innerRef.current,
          currentTarget: innerRef.current,
        } as React.ChangeEvent<HTMLInputElement>;
        onChange?.(syntheticEvent);
      }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setUncontrolledValue(event.target.value);
      }
      onChange?.(event);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Escape' && showClear) {
        event.preventDefault();
        triggerClear();
        return;
      }
      onKeyDown?.(event);
    };

    const handleClearClick = () => {
      triggerClear();
      innerRef.current?.focus();
    };

    const describedBy =
      error && errorText ? errorId : helperText ? helperId : undefined;

    const fieldClasses = [
      'ui-input-field',
      `ui-input-field--${size}`,
      showClear ? 'ui-input-field--clearable' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        className={fieldClasses}
        data-disabled={disabled ? 'true' : undefined}
        data-readonly={readOnly ? 'true' : undefined}
        data-error={error ? 'true' : undefined}
        data-radius={radius}
        data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
      >
        <label htmlFor={inputId} className="ui-input-label">
          {label}
        </label>

        <div className="ui-input-control-wrap">
          <input
            ref={setRef}
            id={inputId}
            className="ui-input"
            value={isControlled ? value : uncontrolledValue}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={error || undefined}
            aria-describedby={describedBy}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            {...props}
          />
          {showClear && (
            <button
              type="button"
              className="ui-input-clear"
              aria-label={clearLabel ?? `Clear ${label.toLowerCase()}`}
              onClick={handleClearClick}
            >
              <ClearIcon />
            </button>
          )}
        </div>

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
);

Input.displayName = 'Input';
