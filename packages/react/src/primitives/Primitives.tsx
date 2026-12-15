import React from 'react';
import './Primitives.css';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export function Label({ children, className = '', ...props }: LabelProps) {
  return (
    <label className={`ui-label ${className}`.trim()} {...props}>
      {children}
    </label>
  );
}

export interface HelperTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function HelperText({ children, className = '', ...props }: HelperTextProps) {
  return (
    <span className={`ui-helper-text ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}

export interface ErrorTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

function WarningIcon() {
  return (
    <svg
      className="ui-error-text__icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 5v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function ErrorText({ children, className = '', ...props }: ErrorTextProps) {
  return (
    <span className={`ui-error-text ${className}`.trim()} role="alert" {...props}>
      <WarningIcon />
      <span>{children}</span>
    </span>
  );
}

export interface SpinnerProps {
  size?: number;
  label?: string;
  className?: string;
}

export function Spinner({ size = 16, label, className = '' }: SpinnerProps) {
  return (
    <svg
      className={`ui-spinner ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface FocusRingProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared 3px outer focus halo wrapper for custom focusable targets.
 */
export function FocusRing({ children, className = '' }: FocusRingProps) {
  return <span className={`ui-focus-ring-wrap ${className}`.trim()}>{children}</span>;
}
