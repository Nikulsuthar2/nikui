import React, { useId, useState } from 'react';
import { Badge, type BadgeVariant } from './Badge';
import { Card } from '../composites/Card';
import './Utilities.css';

/* Kbd */
export function Kbd({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <kbd className={`ui-kbd ${className}`.trim()}>{children}</kbd>;
}

/* Divider */
export function Divider({
  orientation = 'horizontal',
  className = '',
}: {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}) {
  return (
    <hr
      aria-orientation={orientation}
      className={`ui-divider ui-divider--${orientation} ${className}`.trim()}
    />
  );
}

/* Breadcrumb */
export interface BreadcrumbLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

export function Breadcrumb({ items }: { items: BreadcrumbLink[] }) {
  return (
    <nav aria-label="Breadcrumb" className="ui-breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast ? (
              <span className="ui-breadcrumb__current" aria-current="page">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href ?? '#'}
                onClick={(e) => {
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick();
                  }
                }}
              >
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* Stack & Grid */
type SpaceStep = 4 | 8 | 12 | 16 | 24 | 32 | 48;

export function Stack({
  direction = 'column',
  gap = 16,
  align = 'stretch',
  children,
  className = '',
}: {
  direction?: 'row' | 'column';
  gap?: SpaceStep;
  align?: React.CSSProperties['alignItems'];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: `var(--ui-space-${gap})`,
        alignItems: align,
      }}
    >
      {children}
    </div>
  );
}

export function Grid({
  columns = 2,
  gap = 16,
  children,
  className = '',
}: {
  columns?: number;
  gap?: SpaceStep;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: `var(--ui-space-${gap})`,
      }}
    >
      {children}
    </div>
  );
}

/* Progress */
export function Progress({
  value,
  max = 100,
  label = 'Progress',
}: {
  value: number;
  max?: number;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="ui-progress"
    >
      <div className="ui-progress__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* StatCard */
export function StatCard({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta?: { label: string; variant: BadgeVariant };
}) {
  return (
    <Card size="compact">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--ui-space-8)' }}>
        <span style={{ fontSize: 'var(--ui-font-size-13)', color: 'var(--ui-text-secondary)' }}>
          {label}
        </span>
        {delta && <Badge variant={delta.variant}>{delta.label}</Badge>}
      </div>
      <div style={{ fontSize: 'var(--ui-font-size-24)', lineHeight: 'var(--ui-line-height-24)', fontWeight: 'var(--ui-font-weight-semibold)' }}>
        {value}
      </div>
    </Card>
  );
}

/* Toggle & ToggleGroup */
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  children,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}) {
  const [internal, setInternal] = useState(defaultPressed);
  const isControlled = pressed !== undefined;
  const isPressed = isControlled ? pressed : internal;

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      className="ui-toggle"
      onClick={(e) => {
        const next = !isPressed;
        if (!isControlled) setInternal(next);
        onPressedChange?.(next);
        props.onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function ToggleGroup({
  items,
  value,
  onValueChange,
}: {
  items: Array<{ value: string; label: string }>;
  value: string;
  onValueChange: (val: string) => void;
}) {
  return (
    <div role="group" className="ui-toggle-group">
      {items.map((item) => (
        <Toggle
          key={item.value}
          pressed={value === item.value}
          onPressedChange={() => onValueChange(item.value)}
        >
          {item.label}
        </Toggle>
      ))}
    </div>
  );
}

/* Stepper */
export interface StepperItem {
  label: string;
  status: 'complete' | 'current' | 'upcoming';
}

export function Stepper({ steps }: { steps: StepperItem[] }) {
  return (
    <ol className="ui-stepper">
      {steps.map((step, idx) => (
        <li key={step.label} className="ui-stepper__step" data-status={step.status}>
          <span className="ui-stepper__marker" aria-hidden="true">
            {step.status === 'complete' ? '✓' : idx + 1}
          </span>
          <span className="ui-stepper__label">{step.label}</span>
        </li>
      ))}
    </ol>
  );
}

/* Accordion */
export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function Accordion({
  items,
  defaultOpenId,
}: {
  items: AccordionItem[];
  defaultOpenId?: string;
}) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="ui-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id} className="ui-accordion__item">
            <button
              type="button"
              className="ui-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.title}</span>
              <svg
                className="ui-accordion__chevron"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {isOpen && (
              <div id={panelId} className="ui-accordion__panel">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
