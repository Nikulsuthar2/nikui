import React, { createContext, useContext, useId, useState } from 'react';
import { ErrorText } from './Button';
import type { SelectionSize, SelectionVisualState } from './Checkbox';
import './SelectionControls.css';

interface RadioGroupContextValue {
  name: string;
  value?: string;
  size: SelectionSize;
  disabled: boolean;
  error: boolean;
  errorId?: string;
  onSelect: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  label?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  size?: SelectionSize;
  disabled?: boolean;
  error?: boolean;
  errorText?: string;
  orientation?: 'vertical' | 'horizontal';
  children: React.ReactNode;
  className?: string;
}

export function RadioGroup({
  label,
  name,
  value,
  defaultValue,
  onChange,
  size = 'md',
  disabled = false,
  error = false,
  errorText,
  orientation = 'vertical',
  children,
  className = '',
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name ?? generatedName;
  const errorId = `${groupName}-error`;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleSelect = (nextValue: string, event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue, event);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        name: groupName,
        value: currentValue,
        size,
        disabled,
        error,
        errorId: error && errorText ? errorId : undefined,
        onSelect: handleSelect,
      }}
    >
      <fieldset
        className={`ui-radio-group ${className}`.trim()}
        aria-invalid={error || undefined}
        aria-describedby={error && errorText ? errorId : undefined}
      >
        {label && <legend className="ui-radio-group-legend">{label}</legend>}
        <div
          className={`ui-radio-group-items ${
            orientation === 'horizontal' ? 'ui-radio-group-items--horizontal' : ''
          }`.trim()}
        >
          {children}
        </div>
        {error && errorText && <ErrorText id={errorId}>{errorText}</ErrorText>}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label: string;
  value: string;
  size?: SelectionSize;
  error?: boolean;
  errorText?: string;
  forcedState?: SelectionVisualState;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      value,
      size,
      disabled = false,
      error = false,
      errorText,
      forcedState,
      checked,
      defaultChecked,
      name,
      onChange,
      id,
      className = '',
      ...props
    },
    ref
  ) => {
    const group = useContext(RadioGroupContext);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const standaloneErrorId = `${inputId}-error`;

    const resolvedSize = size ?? group?.size ?? 'md';
    const resolvedDisabled = disabled || Boolean(group?.disabled);
    const resolvedError = error || Boolean(group?.error);
    const resolvedName = name ?? group?.name ?? generatedId;

    const isChecked = group ? group.value === value : checked;
    const describedBy =
      error && errorText ? standaloneErrorId : group?.errorId;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (group && event.target.checked) {
        group.onSelect(value, event);
      }
      onChange?.(event);
    };

    return (
      <div className={`ui-choice-wrapper ${className}`.trim()}>
        <label
          htmlFor={inputId}
          className={`ui-choice ui-choice--${resolvedSize}`}
          data-disabled={resolvedDisabled ? 'true' : undefined}
          data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        >
          <input
            ref={ref}
            id={inputId}
            type="radio"
            name={resolvedName}
            value={value}
            className="ui-choice-input"
            checked={isChecked}
            defaultChecked={group ? undefined : defaultChecked}
            disabled={resolvedDisabled}
            aria-invalid={resolvedError || undefined}
            aria-describedby={describedBy}
            onChange={handleChange}
            {...props}
          />
          <span className="ui-radio-circle" aria-hidden="true">
            <span className="ui-radio-dot" />
          </span>
          <span className="ui-choice-label">{label}</span>
        </label>
        {!group && error && errorText && (
          <ErrorText id={standaloneErrorId}>{errorText}</ErrorText>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';
