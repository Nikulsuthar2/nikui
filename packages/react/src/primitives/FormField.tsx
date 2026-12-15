import React, { useId } from 'react';
import { ErrorText, HelperText, Label } from './Primitives';
import './Input.css';

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared form field wrapper pairing Label, control slot, and HelperText / ErrorText.
 */
export function FormField({
  label,
  htmlFor,
  helperText,
  error = false,
  errorText,
  children,
  className = '',
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = htmlFor ?? generatedId;
  const helperId = `${fieldId}-helper`;
  const errorId = `${fieldId}-error`;

  return (
    <div
      className={`ui-input-field ${className}`.trim()}
      data-error={error ? 'true' : undefined}
    >
      <Label htmlFor={fieldId}>{label}</Label>
      {children}
      {error && errorText ? (
        <ErrorText id={errorId}>{errorText}</ErrorText>
      ) : helperText ? (
        <HelperText id={helperId}>{helperText}</HelperText>
      ) : null}
    </div>
  );
}
