import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../primitives/Button';
import { Portal } from '../primitives/Infrastructure';
import { ErrorText } from '../primitives/Primitives';
import { Divider, Kbd, Progress } from '../primitives/Utilities';
import { Dialog } from './Dialog';
import { ListItem, ListView } from './ListView';
import { DropdownMenu, type MenuItemConfig } from './Overlays';
import './Phase12.css';

/* ==========================================================================
   HoverCard
   ========================================================================== */

export interface HoverCardProps {
  trigger: React.ReactElement;
  children: React.ReactNode;
}

export function HoverCard({ trigger, children }: HoverCardProps) {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const scheduleOpen = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPos({ top: rect.bottom + 8, left: rect.left });
      }
      setOpen(true);
    }, 500);
  };

  const close = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <span
      ref={triggerRef}
      style={{ display: 'inline-flex' }}
      onMouseEnter={scheduleOpen}
      onMouseLeave={close}
      onFocus={scheduleOpen}
      onBlur={close}
    >
      {trigger}
      {open && (
        <Portal>
          <div
            className="ui-hovercard"
            style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
            onMouseEnter={() => {
              if (timerRef.current) window.clearTimeout(timerRef.current);
            }}
            onMouseLeave={close}
          >
            {children}
          </div>
        </Portal>
      )}
    </span>
  );
}

/* ==========================================================================
   Menubar
   ========================================================================== */

export interface MenubarMenu {
  label: string;
  items: MenuItemConfig[];
}

export function Menubar({ menus }: { menus: MenubarMenu[] }) {
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  return (
    <div role="menubar" aria-label="Application menu" className="ui-menubar">
      {menus.map((menu, idx) => (
        <DropdownMenu
          key={menu.label}
          items={menu.items}
          trigger={
            <button
              ref={(el) => {
                triggerRefs.current[idx] = el;
              }}
              type="button"
              role="menuitem"
              className="ui-menubar__trigger"
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  triggerRefs.current[(idx + 1) % menus.length]?.focus();
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  triggerRefs.current[(idx - 1 + menus.length) % menus.length]?.focus();
                }
              }}
            >
              {menu.label}
            </button>
          }
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   BottomActionSheet
   ========================================================================== */

export interface ActionSheetItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  leading?: React.ReactNode;
}

export function BottomActionSheet({
  open,
  onOpenChange,
  title = 'Actions',
  actions,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  actions: ActionSheetItem[];
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      variant="sheet"
      side="bottom"
      title={title}
    >
      <ListView>
        {actions.map((act) => (
          <ListItem
            key={act.label}
            leading={act.leading}
            title={
              <span className={act.danger ? 'ui-action-sheet-danger' : undefined}>
                {act.label}
              </span>
            }
            onClick={() => {
              act.onSelect();
              onOpenChange(false);
            }}
          />
        ))}
      </ListView>
      <Divider />
      <Button
        variant="ghost"
        style={{ width: '100%' }}
        onClick={() => onOpenChange(false)}
      >
        Cancel
      </Button>
    </Dialog>
  );
}

/* ==========================================================================
   Banner with dismiss
   ========================================================================== */

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Banner({
  variant = 'info',
  children,
  action,
  onDismiss,
}: {
  variant?: 'info' | 'success' | 'danger';
  children: React.ReactNode;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
}) {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'status'}
      className={`ui-banner ui-banner--${variant}`}
    >
      <div className="ui-banner__left">
        <span>{children}</span>
        {action && (
          <Button variant="ghost" size="sm" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={<CloseIcon />}
          aria-label="Dismiss banner"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}

/* ==========================================================================
   UploadProgressRow
   ========================================================================== */

function RetryIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 8a5 5 0 1 1-1.35-3.42M13 2.5v2.75h-2.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UploadProgressRow({
  fileName,
  sizeLabel,
  progress,
  errorText,
  onCancel,
  onRetry,
}: {
  fileName: string;
  sizeLabel: string;
  progress: number;
  errorText?: string;
  onCancel?: () => void;
  onRetry?: () => void;
}) {
  const isError = Boolean(errorText);
  return (
    <ListItem
      title={fileName}
      meta={sizeLabel}
      description={
        isError ? (
          <ErrorText>{errorText}</ErrorText>
        ) : (
          <Progress value={progress} label={`${fileName} upload progress`} />
        )
      }
      actions={
        isError ? (
          onRetry ? (
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<RetryIcon />}
              aria-label="Retry upload"
              onClick={onRetry}
            />
          ) : undefined
        ) : onCancel ? (
          <Button
            variant="ghost"
            size="sm"
            leadingIcon={<CloseIcon />}
            aria-label="Cancel upload"
            onClick={onCancel}
          />
        ) : undefined
      }
    />
  );
}

/* ==========================================================================
   CommandSearchResults
   ========================================================================== */

export interface CommandResultItem {
  id: string;
  title: string;
  description?: string;
  leading?: React.ReactNode;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandResultGroup {
  title: string;
  items: CommandResultItem[];
}

export function CommandSearchResults({ groups }: { groups: CommandResultGroup[] }) {
  return (
    <div className="ui-cmd-results">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="ui-cmd-group__header">{group.title}</h3>
          <ListView density="compact">
            {group.items.map((item) => (
              <ListItem
                key={item.id}
                leading={item.leading}
                title={item.title}
                description={item.description}
                meta={item.shortcut ? <Kbd>{item.shortcut}</Kbd> : undefined}
                onClick={item.onSelect}
              />
            ))}
          </ListView>
        </div>
      ))}
    </div>
  );
}
