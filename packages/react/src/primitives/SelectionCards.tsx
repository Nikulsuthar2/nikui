import React, { useId, useState } from 'react';
import { Badge } from './Badge';
import { VisuallyHidden } from './Infrastructure';
import { HelperText } from './Primitives';
import './SelectionControls.css';
import './SelectionCards.css';

/* ==========================================================================
   RadioCard & CheckboxCard
   ========================================================================== */

export interface SelectionCardProps {
  value: string;
  title: string;
  description?: string;
  price?: string;
  badge?: string;
  disabled?: boolean;
  checked?: boolean;
  name?: string;
  onChange?: (checked: boolean) => void;
}

export function RadioCard({
  value,
  title,
  description,
  price,
  badge,
  disabled = false,
  checked = false,
  name,
  onChange,
}: SelectionCardProps) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="ui-choice-card"
      data-selected={checked ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        className="ui-choice-input"
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <div className="ui-choice-card__top">
        <div className="ui-choice-card__title-row">
          <span className="ui-choice-card__title">{title}</span>
          {badge && <Badge variant="accent">{badge}</Badge>}
        </div>
        <span className="ui-radio-circle" style={{ width: '20px', height: '20px' }} aria-hidden="true">
          <span
            className="ui-radio-dot"
            style={checked ? { opacity: 1, transform: 'scale(1)' } : undefined}
          />
        </span>
      </div>
      {description && <p className="ui-choice-card__description">{description}</p>}
      {price && <span className="ui-choice-card__price">{price}</span>}
    </label>
  );
}

export function CheckboxCard({
  value,
  title,
  description,
  price,
  badge,
  disabled = false,
  checked = false,
  onChange,
}: SelectionCardProps) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="ui-choice-card"
      data-selected={checked ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      <input
        id={id}
        type="checkbox"
        value={value}
        checked={checked}
        disabled={disabled}
        className="ui-choice-input"
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <div className="ui-choice-card__top">
        <div className="ui-choice-card__title-row">
          <span className="ui-choice-card__title">{title}</span>
          {badge && <Badge variant="accent">{badge}</Badge>}
        </div>
        <span
          className="ui-checkbox-box"
          style={{
            width: '20px',
            height: '20px',
            backgroundColor: checked ? 'var(--ui-accent)' : undefined,
            borderColor: checked ? 'var(--ui-accent)' : undefined,
          }}
          aria-hidden="true"
        >
          {checked && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6.25 4.75 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
      {description && <p className="ui-choice-card__description">{description}</p>}
      {price && <span className="ui-choice-card__price">{price}</span>}
    </label>
  );
}

/* ==========================================================================
   Rating
   ========================================================================== */

export interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  showValue?: boolean;
  reviewCount?: number;
  label?: string;
}

function StarSvg({ fillPercent }: { fillPercent: 0 | 50 | 100 }) {
  const gradId = useId();
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {fillPercent === 50 && (
        <defs>
          <linearGradient id={gradId}>
            <stop offset="50%" stopColor="var(--ui-accent)" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M8 1.5l1.95 4 4.4.64-3.18 3.1.75 4.38L8 11.55l-3.92 2.07.75-4.38L1.65 6.14l4.4-.64L8 1.5Z"
        fill={
          fillPercent === 100
            ? 'var(--ui-accent)'
            : fillPercent === 50
            ? `url(#${gradId})`
            : 'none'
        }
        stroke={fillPercent > 0 ? 'var(--ui-accent)' : 'var(--ui-border)'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Rating({
  value,
  onChange,
  readOnly = false,
  showValue = false,
  reviewCount,
  label = 'Rating',
}: RatingProps) {
  const [hoverVal, setHoverVal] = useState<number | null>(null);
  const displayVal = hoverVal ?? value;

  if (readOnly) {
    return (
      <div className="ui-rating">
        <div
          role="img"
          aria-label={`Rated ${value} out of 5`}
          className="ui-rating__stars"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const fill: 0 | 50 | 100 =
              displayVal >= star ? 100 : displayVal >= star - 0.5 ? 50 : 0;
            return <StarSvg key={star} fillPercent={fill} />;
          })}
        </div>
        {showValue && (
          <HelperText>
            {value} out of 5{reviewCount !== undefined ? ` (${reviewCount} reviews)` : ''}
          </HelperText>
        )}
      </div>
    );
  }

  return (
    <div className="ui-rating">
      <div role="radiogroup" aria-label={label} className="ui-rating__stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={Math.round(value) === star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            className="ui-rating__star-btn"
            onMouseEnter={() => setHoverVal(star)}
            onMouseLeave={() => setHoverVal(null)}
            onClick={() => onChange?.(star)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                onChange?.(Math.min(5, star + 1));
              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                onChange?.(Math.max(1, star - 1));
              }
            }}
          >
            <StarSvg fillPercent={displayVal >= star ? 100 : 0} />
          </button>
        ))}
      </div>
      {showValue && (
        <HelperText>
          {value} out of 5{reviewCount !== undefined ? ` (${reviewCount} reviews)` : ''}
        </HelperText>
      )}
    </div>
  );
}

/* ==========================================================================
   Link
   ========================================================================== */

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
  children: React.ReactNode;
}

export function Link({
  external = false,
  children,
  className = '',
  ...props
}: LinkProps) {
  return (
    <a
      className={`ui-link ${className}`.trim()}
      target={external ? '_blank' : props.target}
      rel={external ? 'noopener noreferrer' : props.rel}
      {...props}
    >
      <span>{children}</span>
      {external && (
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M4.5 2.5h5v5m0-5L4 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <VisuallyHidden>(opens in new tab)</VisuallyHidden>
        </>
      )}
    </a>
  );
}

/* ==========================================================================
   StatusIndicator
   ========================================================================== */

export type StatusVariant = 'online' | 'offline' | 'syncing' | 'error';

export function StatusIndicator({
  variant,
  label,
}: {
  variant: StatusVariant;
  label: string;
}) {
  return (
    <span className={`ui-status-indicator ui-status-indicator--${variant}`}>
      <span className="ui-status-indicator__dot" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
