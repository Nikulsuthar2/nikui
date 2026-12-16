import React, { useEffect, useId, useRef, useState } from 'react';
import { FocusScope, Portal } from '../primitives/Infrastructure';
import './Overlays.css';

/* ==========================================================================
   Tooltip
   ========================================================================== */

export interface TooltipProps {
  content: string;
  children: React.ReactElement;
}

export function Tooltip({ content, children }: TooltipProps) {
  const tooltipId = useId();
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const show = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPos({ top: rect.top - 6, left: rect.left + rect.width / 2 });
      }
      setVisible(true);
    }, 300);
  };

  const hide = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hide();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [visible]);

  const childWithAria = React.cloneElement(children, {
    'aria-describedby': visible ? tooltipId : undefined,
  });

  return (
    <span
      ref={triggerRef}
      className="ui-tooltip-trigger"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {childWithAria}
      {visible && (
        <Portal>
          <span
            id={tooltipId}
            role="tooltip"
            className="ui-tooltip"
            style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
          >
            {content}
          </span>
        </Portal>
      )}
    </span>
  );
}

/* ==========================================================================
   Popover
   ========================================================================== */

export interface PopoverProps {
  trigger: React.ReactElement;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({ trigger, children, open, onOpenChange }: PopoverProps) {
  const triggerWrapRef = useRef<HTMLSpanElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const syncPos = () => {
    if (!triggerWrapRef.current) return;
    const rect = triggerWrapRef.current.getBoundingClientRect();
    setPos({ top: rect.bottom + 6, left: rect.left });
  };

  useEffect(() => {
    if (!isOpen) return;
    syncPos();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        const btn = triggerWrapRef.current?.querySelector<HTMLElement>('button, a, [tabindex]');
        btn?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!triggerWrapRef.current?.contains(t) && !panelRef.current?.contains(t)) {
        setOpen(false);
      }
    };
    window.addEventListener('scroll', syncPos, true);
    window.addEventListener('resize', syncPos);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('scroll', syncPos, true);
      window.removeEventListener('resize', syncPos);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [isOpen]);

  const clonedTrigger = React.cloneElement(trigger, {
    'aria-expanded': isOpen,
    onClick: (e: React.MouseEvent) => {
      trigger.props.onClick?.(e);
      setOpen(!isOpen);
    },
  });

  return (
    <span ref={triggerWrapRef} style={{ display: 'inline-flex' }}>
      {clonedTrigger}
      {isOpen && (
        <Portal>
          <FocusScope active={isOpen} trap={false} restoreFocus autoFocus={false}>
            <div
              ref={panelRef}
              className="ui-popover"
              style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
            >
              {children}
            </div>
          </FocusScope>
        </Portal>
      )}
    </span>
  );
}

/* ==========================================================================
   DropdownMenu & ContextMenu
   ========================================================================== */

export interface MenuItemConfig {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
  dividerBefore?: boolean;
}

interface MenuSurfaceProps {
  items: MenuItemConfig[];
  pos: { top: number; left: number };
  onClose: (restoreFocus?: boolean) => void;
}

function MenuSurface({ items, pos, onClose }: MenuSurfaceProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const firstEnabled = itemRefs.current.find((el) => el && !el.disabled);
    firstEnabled?.focus();

    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose(true);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleItemKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabledIndices = items
      .map((item, i) => (!item.disabled ? i : -1))
      .filter((i) => i !== -1);
    if (enabledIndices.length === 0) return;

    const posInEnabled = enabledIndices.indexOf(idx);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = enabledIndices[(posInEnabled + 1) % enabledIndices.length];
      itemRefs.current[nextIdx]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx =
        enabledIndices[(posInEnabled - 1 + enabledIndices.length) % enabledIndices.length];
      itemRefs.current[prevIdx]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[enabledIndices[0]]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[enabledIndices[enabledIndices.length - 1]]?.focus();
    }
  };

  return (
    <Portal>
      <FocusScope active trap restoreFocus={false} autoFocus={false}>
        <div
          ref={menuRef}
          role="menu"
          className="ui-menu"
          style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
        >
          {items.map((item, idx) => (
            <React.Fragment key={item.label}>
              {item.dividerBefore && <div className="ui-menu__divider" role="separator" />}
              <button
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={`ui-menu__item ${item.danger ? 'ui-menu__item--danger' : ''}`.trim()}
                onKeyDown={(e) => handleItemKeyDown(e, idx)}
                onClick={() => {
                  item.onSelect();
                  onClose(true);
                }}
              >
                <span>{item.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      </FocusScope>
    </Portal>
  );
}

export interface DropdownMenuProps {
  trigger: React.ReactElement;
  items: MenuItemConfig[];
}

export function DropdownMenu({ trigger, items }: DropdownMenuProps) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const openMenu = () => {
    if (wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 4, left: rect.left });
    }
    setOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      const btn = wrapRef.current?.querySelector<HTMLElement>('button, a, [tabindex]');
      btn?.focus();
    }
  };

  const clonedTrigger = React.cloneElement(trigger, {
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    onClick: (e: React.MouseEvent) => {
      trigger.props.onClick?.(e);
      if (open) closeMenu(false);
      else openMenu();
    },
  });

  return (
    <span ref={wrapRef} style={{ display: 'inline-flex' }}>
      {clonedTrigger}
      {open && typeof document !== 'undefined' && (
        <MenuSurface items={items} pos={pos} onClose={closeMenu} />
      )}
    </span>
  );
}

export interface ContextMenuProps {
  items: MenuItemConfig[];
  children: React.ReactNode;
}

export function ContextMenu({ items, children }: ContextMenuProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      targetRef.current?.focus();
    }
  };

  return (
    <div
      ref={targetRef}
      tabIndex={0}
      style={{ display: 'inline-flex', borderRadius: 'var(--radius-container)' }}
      onContextMenu={(e) => {
        e.preventDefault();
        setPos({ top: e.clientY, left: e.clientX });
        setOpen(true);
      }}
      onKeyDown={(e) => {
        if (e.shiftKey && e.key === 'F10' && targetRef.current) {
          e.preventDefault();
          const rect = targetRef.current.getBoundingClientRect();
          setPos({ top: rect.top + rect.height / 2, left: rect.left + rect.width / 2 });
          setOpen(true);
        }
      }}
    >
      {children}
      {open && typeof document !== 'undefined' && (
        <MenuSurface items={items} pos={pos} onClose={closeMenu} />
      )}
    </div>
  );
}
