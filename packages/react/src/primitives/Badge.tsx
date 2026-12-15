import React from 'react';
import './Badge.css';

export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'danger';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
  children?: React.ReactNode;
}

/**
 * Non-interactive status or count label.
 * When `dot` is true without text children, provide an `aria-label`.
 */
export function Badge({
  variant = 'neutral',
  dot = false,
  children,
  className = '',
  ...props
}: BadgeProps) {
  const hasText = React.Children.count(children) > 0;
  const isDotOnly = dot && !hasText;

  const classes = [
    'ui-badge',
    `ui-badge--${variant}`,
    isDotOnly ? 'ui-badge--dot-only' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...props}>
      {dot && <span className="ui-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
