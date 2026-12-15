import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ErrorText, HelperText } from './Primitives';
import type { InputRadius, InputSize, InputVisualState } from './Input';
import './Input.css';
import './Textarea.css';

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  size?: InputSize;
  radius?: InputRadius;
  autoGrow?: boolean;
  resizable?: boolean;
  showCount?: boolean;
  forcedState?: InputVisualState;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error = false,
      errorText,
      size = 'md',
      radius,
      autoGrow = false,
      resizable = false,
      showCount = false,
      disabled = false,
      readOnly = false,
      rows = 3,
      maxLength,
      value,
      defaultValue,
      onChange,
      forcedState,
      id,
      className = '',
      ...props
    },
    forwardedRef
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const helperId = `${textareaId}-helper`;
    const errorId = `${textareaId}-error`;
    const innerRef = useRef<HTMLTextAreaElement | null>(null);

    const isControlled = value !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState<string>(
      defaultValue !== undefined ? String(defaultValue) : ''
    );
    const currentValue = isControlled ? String(value) : uncontrolledValue;

    const setRef = (node: HTMLTextAreaElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const syncHeight = useCallback(() => {
      const el = innerRef.current;
      if (!el || !autoGrow) return;
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }, [autoGrow]);

    useEffect(() => {
      syncHeight();
    }, [currentValue, syncHeight]);

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) {
        setUncontrolledValue(event.target.value);
      }
      onChange?.(event);
    };

    const describedBy =
      error && errorText ? errorId : helperText ? helperId : undefined;

    return (
      <div
        className={`ui-input-field ui-input-field--${size} ${className}`.trim()}
        data-disabled={disabled ? 'true' : undefined}
        data-readonly={readOnly ? 'true' : undefined}
        data-error={error ? 'true' : undefined}
        data-radius={radius}
        data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
      >
        <label htmlFor={textareaId} className="ui-input-label">
          {label}
        </label>

        <div className="ui-input-control-wrap">
          <textarea
            ref={setRef}
            id={textareaId}
            className={`ui-textarea ${resizable ? 'ui-textarea--resizable' : ''}`.trim()}
            rows={Math.max(rows, 3)}
            maxLength={maxLength}
            value={isControlled ? value : uncontrolledValue}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={error || undefined}
            aria-describedby={describedBy}
            onChange={handleChange}
            {...props}
          />
        </div>

        {(error && errorText) || helperText || showCount ? (
          <div className="ui-textarea-footer">
            {error && errorText ? (
              <ErrorText id={errorId}>{errorText}</ErrorText>
            ) : helperText ? (
              <HelperText id={helperId}>{helperText}</HelperText>
            ) : (
              <span />
            )}
            {showCount && (
              <span className="ui-textarea-count">
                {currentValue.length}
                {maxLength !== undefined ? ` / ${maxLength}` : ''}
              </span>
            )}
          </div>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
