import React from 'react';
import type { InputRadius } from '../primitives/Input';
import './Card.css';

export type CardVariant = 'default' | 'interactive';
export type CardSize = 'compact' | 'default';
export type CardDensity = 'default' | 'compact';

export interface CardProps {
  variant?: CardVariant;
  size?: CardSize;
  density?: CardDensity;
  media?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  radius?: InputRadius;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  forcedState?: 'default' | 'hover' | 'focus-visible';
  className?: string;
}

export function Card({
  variant = 'default',
  size = 'default',
  density = 'default',
  media,
  title,
  description,
  footer,
  children,
  radius,
  href,
  onClick,
  forcedState,
  className = '',
}: CardProps) {
  const isInteractive = variant === 'interactive';
  const classes = [
    'ui-card',
    size === 'compact' ? 'ui-card--compact' : '',
    density === 'compact' ? 'ui-card--density-compact' : '',
    isInteractive ? 'ui-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const titleTooltip = typeof title === 'string' ? title : undefined;

  const content = (
    <>
      {media && <div className="ui-card__media">{media}</div>}
      {(title || description) && (
        <div className="ui-card__header">
          {title && (
            <h3 className="ui-card__title" title={titleTooltip}>
              {title}
            </h3>
          )}
          {description && <p className="ui-card__description">{description}</p>}
        </div>
      )}
      {children && <div className="ui-card__body">{children}</div>}
      {footer && <div className="ui-card__footer">{footer}</div>}
    </>
  );

  if (isInteractive && href) {
    return (
      <a
        href={href}
        className={classes}
        data-radius={radius}
        data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </a>
    );
  }

  if (isInteractive) {
    return (
      <button
        type="button"
        className={classes}
        data-radius={radius}
        data-state={forcedState && forcedState !== 'default' ? forcedState : undefined}
        onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={classes} data-radius={radius}>
      {content}
    </div>
  );
}
