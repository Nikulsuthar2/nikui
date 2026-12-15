import React from 'react';
import { Button } from './Button';
import './ContentPrimitives.css';

/* ==========================================================================
   Avatar & AvatarGroup
   ========================================================================== */

export interface AvatarProps {
  src?: string;
  alt?: string;
  name: string;
  size?: 24 | 32 | 40;
  shape?: 'circle' | 'rounded';
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  size = 32,
  shape = 'circle',
  className = '',
}: AvatarProps) {
  return (
    <span
      className={`ui-avatar ui-avatar--${size} ui-avatar--${shape} ${className}`.trim()}
      role="img"
      aria-label={alt ?? name}
      title={name}
    >
      {src ? <img src={src} alt={alt ?? name} /> : getInitials(name)}
    </span>
  );
}

export interface AvatarGroupProps {
  items: Array<{ name: string; src?: string }>;
  max?: number;
  size?: 24 | 32 | 40;
  shape?: 'circle' | 'rounded';
}

export function AvatarGroup({
  items,
  max = 4,
  size = 32,
  shape = 'circle',
}: AvatarGroupProps) {
  const visible = items.slice(0, max);
  const extra = items.length - visible.length;

  return (
    <div className="ui-avatar-group">
      {visible.map((item) => (
        <Avatar key={item.name} name={item.name} src={item.src} size={size} shape={shape} />
      ))}
      {extra > 0 && (
        <span
          className={`ui-avatar ui-avatar--${size} ui-avatar--${shape}`}
          aria-label={`${extra} more members`}
        >
          +{extra}
        </span>
      )}
    </div>
  );
}

/* ==========================================================================
   Alert / Banner
   ========================================================================== */

export interface AlertProps {
  variant?: 'info' | 'success' | 'danger';
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

function AlertIcon({ variant }: { variant: 'info' | 'success' | 'danger' }) {
  if (variant === 'success') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.5 8.25 7.25 10 10.75 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === 'danger') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 5v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="11" r="0.75" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7.5V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5.25" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function Alert({
  variant = 'info',
  title,
  description,
  action,
  className = '',
}: AlertProps) {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={`ui-alert ui-alert--${variant} ${className}`.trim()}
    >
      <div className="ui-alert__left">
        <span className="ui-alert__icon">
          <AlertIcon variant={variant} />
        </span>
        <div>
          <p className="ui-alert__title">{title}</p>
          {description && <p className="ui-alert__description">{description}</p>}
        </div>
      </div>
      {action && (
        <Button variant="ghost" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* ==========================================================================
   Skeleton
   ========================================================================== */

export interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
  className?: string;
}

export function Skeleton({
  variant = 'text',
  width = '100%',
  height = variant === 'text' ? '14px' : '48px',
  className = '',
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={`ui-skeleton ui-skeleton--${variant} ${className}`.trim()}
      style={{ width, height }}
    />
  );
}
