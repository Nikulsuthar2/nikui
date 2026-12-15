import React from 'react';
import { Checkbox } from '../primitives/Checkbox';
import './ListView.css';

export interface ListViewProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  density?: 'default' | 'compact';
  selectable?: boolean;
  selectedCount?: number;
  bulkActions?: React.ReactNode;
  ariaLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function ListView({
  header,
  footer,
  density = 'default',
  selectable = false,
  selectedCount = 0,
  bulkActions,
  ariaLabel = 'List',
  children,
  className = '',
}: ListViewProps) {
  return (
    <div
      className={`ui-listview-wrap ${
        density === 'compact' ? 'ui-listview--compact' : ''
      } ${className}`.trim()}
    >
      {selectable && selectedCount > 0 && (
        <div className="ui-listview-bulk-bar" role="status">
          <span>{selectedCount} selected</span>
          {bulkActions && (
            <div className="ui-listview-bulk-actions">{bulkActions}</div>
          )}
        </div>
      )}
      <div className="ui-listview">
        {header && <div className="ui-listview__header">{header}</div>}
        <ul
          className="ui-listview__list"
          role={selectable ? 'listbox' : undefined}
          aria-multiselectable={selectable ? true : undefined}
          aria-label={ariaLabel}
        >
          {children}
        </ul>
        {footer && <div className="ui-listview__footer">{footer}</div>}
      </div>
    </div>
  );
}

export interface ListItemProps {
  leading?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  selected?: boolean;
  disabled?: boolean;
  chevron?: boolean;
  selectable?: boolean;
  onSelectChange?: (checked: boolean, shiftKey: boolean) => void;
  className?: string;
}

function ChevronRightIcon() {
  return (
    <svg
      className="ui-listitem__chevron"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ListItem({
  leading,
  title,
  description,
  meta,
  badge,
  actions,
  href,
  onClick,
  selected = false,
  disabled = false,
  chevron = false,
  selectable = false,
  onSelectChange,
  className = '',
}: ListItemProps) {
  const isNavigable = Boolean(href);
  const isClickable = Boolean(href || onClick);

  const classes = [
    'ui-listitem',
    isClickable ? 'ui-listitem--clickable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <div className="ui-listitem__left">
        {selectable && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              if (!disabled && onSelectChange) {
                onSelectChange(!selected, e.shiftKey);
              }
            }}
          >
            <Checkbox
              label=""
              aria-label={`Select ${typeof title === 'string' ? title : 'row'}`}
              checked={selected}
              disabled={disabled}
              onChange={() => {}}
            />
          </div>
        )}
        {leading && <span className="ui-listitem__leading">{leading}</span>}
        <div className="ui-listitem__main">
          <span className="ui-listitem__title">{title}</span>
          {description && (
            <span className="ui-listitem__description">{description}</span>
          )}
          {meta && <span className="ui-listitem__meta-mobile">{meta}</span>}
        </div>
      </div>

      <div className="ui-listitem__trailing">
        {meta && <span className="ui-listitem__meta">{meta}</span>}
        {badge}
        {actions && (
          <span
            className="ui-listitem__actions"
            onClick={(e) => e.stopPropagation()}
          >
            {actions}
          </span>
        )}
        {chevron && <ChevronRightIcon />}
      </div>
    </>
  );

  if (isNavigable) {
    return (
      <li>
        <a
          href={disabled ? undefined : href}
          className={classes}
          data-selected={selected ? 'true' : undefined}
          data-disabled={disabled ? 'true' : undefined}
          aria-disabled={disabled || undefined}
          onClick={disabled ? (e) => e.preventDefault() : (onClick as React.MouseEventHandler<HTMLAnchorElement>)}
        >
          {inner}
        </a>
      </li>
    );
  }

  if (onClick && !selectable) {
    return (
      <li>
        <button
          type="button"
          className={classes}
          disabled={disabled}
          data-selected={selected ? 'true' : undefined}
          data-disabled={disabled ? 'true' : undefined}
          onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
        >
          {inner}
        </button>
      </li>
    );
  }

  return (
    <li
      role={selectable ? 'option' : undefined}
      aria-selected={selectable ? selected : undefined}
      tabIndex={selectable && !disabled ? 0 : undefined}
      className={classes}
      data-selected={selected ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      onClick={(e) => {
        if (disabled) return;
        if (selectable && onSelectChange) {
          onSelectChange(!selected, e.shiftKey);
        } else {
          onClick?.(e);
        }
      }}
      onKeyDown={(e) => {
        if (disabled || !selectable || !onSelectChange) return;
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          onSelectChange(!selected, e.shiftKey);
        }
      }}
    >
      {inner}
    </li>
  );
}

export interface DetailListItem {
  label: string;
  value: React.ReactNode;
}

export interface DetailListProps {
  items: DetailListItem[];
  columns?: 1 | 2;
  className?: string;
}

export function DetailList({ items, columns = 2, className = '' }: DetailListProps) {
  return (
    <dl
      className={`ui-detaillist ${columns === 2 ? 'ui-detaillist--2' : ''} ${className}`.trim()}
    >
      {items.map((item) => (
        <div key={item.label} className="ui-detaillist__row">
          <dt className="ui-detaillist__label">{item.label}</dt>
          <dd className="ui-detaillist__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
