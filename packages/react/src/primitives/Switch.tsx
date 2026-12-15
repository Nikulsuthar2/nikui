import React, { useId, useState } from 'react';
import { ErrorText } from './Button';
import type { SelectionSize, SelectionVisualState } from './Checkbox';
import './SelectionControls.css';

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'role'> {
  label: string;
  size?: SelectionSize;
  error?: boolean;
  errorText?: string;
  forcedState?: SelectionVisualState;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      size = 'md',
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
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const [internalChecked, setInternalChecked] = useState(Boolean(defaultChecked));
    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? Boolean(checked) : internalChecked;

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
          data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            role="switch"
            className="ui-choice-input"
            checked={currentChecked}
            disabled={disabled}
            aria-checked={currentChecked}
            aria-invalid={error || undefined}
            aria-describedby={error && errorText ? errorId : undefined}
            onChange={handleChange}
            {...props}
          />
          <span className="ui-switch-track" aria-hidden="true">
            <span className="ui-switch-thumb" />
          </span>
          <span className="ui-choice-label">{label}</span>
        </label>
        {error && errorText && <ErrorText id={errorId}>{errorText}</ErrorText>}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
