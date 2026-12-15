import React, { useEffect, useId, useRef } from 'react';
import { ErrorText } from './Button';
import './SelectionControls.css';

export type SelectionSize = 'sm' | 'md' | 'lg';
export type SelectionVisualState = 'default' | 'hover' | 'focus-visible';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label: string;
  size?: SelectionSize;
  indeterminate?: boolean;
  error?: boolean;
  errorText?: string;
  forcedState?: SelectionVisualState;
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 6.25 4.75 8.5 9.5 3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IndeterminateIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.75 6h6.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      size = 'md',
      indeterminate = false,
      disabled = false,
      error = false,
      errorText,
      forcedState,
      checked,
      defaultChecked,
      onChange,
      id,
      className = '',
      ...props
    },
    forwardedRef
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const innerRef = useRef<HTMLInputElement | null>(null);
    const [internalChecked, setInternalChecked] = React.useState(Boolean(defaultChecked));
    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? checked : internalChecked;

    const setRef = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalChecked(event.target.checked);
      }
      onChange?.(event);
    };

    return (
      <div className={`ui-choice-wrapper ${className}`.trim()}>
        <label
          htmlFor={inputId}
          className={`ui-choice ui-choice--${size}`}
          data-disabled={disabled ? 'true' : undefined}
          data-indeterminate={indeterminate ? 'true' : undefined}
          data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        >
          <input
            ref={setRef}
            id={inputId}
            type="checkbox"
            className="ui-choice-input"
            checked={isControlled ? checked : internalChecked}
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : undefined}
            aria-invalid={error || undefined}
            aria-describedby={error && errorText ? errorId : undefined}
            onChange={handleChange}
            {...props}
          />
          <span className="ui-checkbox-box" aria-hidden="true">
            {indeterminate ? <IndeterminateIcon /> : currentChecked ? <CheckIcon /> : null}
          </span>
          <span className="ui-choice-label">{label}</span>
        </label>
        {error && errorText && <ErrorText id={errorId}>{errorText}</ErrorText>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
