import React, { useEffect, useId, useState } from 'react';
import { Button } from '../primitives/Button';
import { FocusScope, Portal } from '../primitives/Infrastructure';
import './Dialog.css';

export type DialogSize = 'sm' | 'md' | 'lg';
export type DialogVariant = 'dialog' | 'sheet';
export type SheetSide = 'right' | 'left' | 'bottom' | 'top';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  size?: DialogSize;
  variant?: DialogVariant;
  /** Edge the sheet slides in/out from when `variant="sheet"`. */
  side?: SheetSide;
  dismissible?: boolean;
  className?: string;
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
  size = 'md',
  variant = 'dialog',
  side = 'right',
  dismissible = true,
  className = '',
}: DialogProps) {
  const titleId = useId();
  const descriptionId = useId();

  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      setClosing(false);
      return;
    }

    if (!rendered) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRendered(false);
      setClosing(false);
      return;
    }

    setClosing(true);
    const duration = variant === 'sheet' ? 240 : 200;
    const timer = window.setTimeout(() => {
      setRendered(false);
      setClosing(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [open, rendered, variant]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dismissible) {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, dismissible, onOpenChange]);

  if (!rendered) return null;

  const isSheet = variant === 'sheet';

  return (
    <Portal>
      <div
        className={`ui-dialog-backdrop ${
          isSheet ? `ui-dialog-backdrop--sheet ui-dialog-backdrop--sheet-${side}` : ''
        }`.trim()}
        data-closing={closing ? 'true' : undefined}
        onMouseDown={(event) => {
          if (dismissible && event.target === event.currentTarget) {
            onOpenChange(false);
          }
        }}
      >
        <FocusScope active={open} trap restoreFocus autoFocus>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            tabIndex={-1}
            data-closing={closing ? 'true' : undefined}
            className={`ui-dialog-panel ui-dialog-panel--${size} ${
              isSheet ? `ui-dialog-panel--sheet-${side}` : ''
            } ${className}`.trim()}
          >
            <div className="ui-dialog-header">
              <div className="ui-dialog-heading">
                <h2 id={titleId} className="ui-dialog-title">
                  {title}
                </h2>
                {description && (
                  <p id={descriptionId} className="ui-dialog-description">
                    {description}
                  </p>
                )}
              </div>
              {dismissible && (
                <Button
                  variant="ghost"
                  size="sm"
                  leadingIcon={<CloseIcon />}
                  aria-label="Close"
                  onClick={() => onOpenChange(false)}
                />
              )}
            </div>

            {children && <div className="ui-dialog-body">{children}</div>}
            {footer && <div className="ui-dialog-footer">{footer}</div>}
          </div>
        </FocusScope>
      </div>
    </Portal>
  );
}
