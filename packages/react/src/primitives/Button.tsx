import React from 'react';
import { ErrorText, Spinner, type ErrorTextProps } from './Primitives';
import './Button.css';

export { ErrorText, type ErrorTextProps };

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'capsule' | 'rounded' | 'square' | 'sharp';
export type ButtonVisualState = 'default' | 'hover' | 'active' | 'focus-visible';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual hierarchy variant. Only `ghost` uses blue accent; `primary` uses `text-primary` fill. */
  variant?: ButtonVariant;
  /** Size step on the 4px grid; all sizes enforce a >= 36px touch target. */
  size?: ButtonSize;
  /** Overrides the root `data-shape` radius preset for this button instance only. */
  radius?: ButtonRadius;
  /** Shows a loading indicator, sets `aria-busy="true"`, and blocks activation. */
  loading?: boolean;
  /** Marks the button invalid (`aria-invalid="true"`) without altering button appearance. */
  error?: boolean;
  /** Optional leading icon (stroke width 1.5 or 2). */
  leadingIcon?: React.ReactNode;
  /** Optional trailing icon (stroke width 1.5 or 2). */
  trailingIcon?: React.ReactNode;
  /** Forces a visual state for documentation/inspection purposes. */
  forcedState?: ButtonVisualState;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      radius,
      type = 'button',
      disabled = false,
      loading = false,
      error = false,
      leadingIcon,
      trailingIcon,
      forcedState,
      className = '',
      onClick,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const isBlocked = disabled || loading;
    const isIconOnly =
      React.Children.count(children) === 0 && Boolean(leadingIcon || trailingIcon);

    const classes = [
      'ui-btn',
      `ui-btn--${variant}`,
      `ui-btn--${size}`,
      isIconOnly ? 'ui-btn--icon-only' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (isBlocked) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (isBlocked && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        return;
      }
      onKeyDown?.(event);
    };

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled}
        aria-disabled={isBlocked || undefined}
        aria-busy={loading || undefined}
        aria-invalid={error || undefined}
        data-loading={loading ? 'true' : undefined}
        data-radius={radius}
        data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {loading && <Spinner />}
        {!loading && leadingIcon && (
          <span className="ui-btn__icon" aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        {children}
        {!loading && trailingIcon && (
          <span className="ui-btn__icon" aria-hidden="true">
            {trailingIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
