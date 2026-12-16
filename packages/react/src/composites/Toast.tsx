import React, { useEffect, useState } from 'react';
import { Button } from '../primitives/Button';
import { Portal } from '../primitives/Infrastructure';
import './Toast.css';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  description?: string;
  action?: ToastAction;
  duration?: number;
}

export interface ToastRecord extends ToastOptions {
  id: string;
  variant: ToastVariant;
  title: string;
  leaving?: boolean;
}

type Listener = (visible: ToastRecord[]) => void;

const MAX_VISIBLE = 3;
let counter = 0;
let visibleToasts: ToastRecord[] = [];
let queuedToasts: ToastRecord[] = [];
const listeners = new Set<Listener>();
const timers = new Map<string, number>();

function notify() {
  const snapshot = [...visibleToasts];
  listeners.forEach((l) => l(snapshot));
}

function scheduleDismiss(item: ToastRecord) {
  if (item.variant === 'error' || item.action) return;
  const ms = item.duration ?? 5000;
  if (ms <= 0 || !Number.isFinite(ms)) return;
  const existing = timers.get(item.id);
  if (existing) window.clearTimeout(existing);
  const timer = window.setTimeout(() => {
    toast.dismiss(item.id);
  }, ms);
  timers.set(item.id, timer);
}

function pauseDismiss(id: string) {
  const existing = timers.get(id);
  if (existing) {
    window.clearTimeout(existing);
    timers.delete(id);
  }
}

function promoteFromQueue() {
  while (visibleToasts.length < MAX_VISIBLE && queuedToasts.length > 0) {
    const next = queuedToasts.shift()!;
    visibleToasts = [...visibleToasts, next];
    scheduleDismiss(next);
  }
}

function enqueue(variant: ToastVariant, title: string, options: ToastOptions = {}): string {
  const id = `toast-${++counter}`;
  const record: ToastRecord = { id, variant, title, ...options };

  if (visibleToasts.length < MAX_VISIBLE) {
    visibleToasts = [...visibleToasts, record];
    scheduleDismiss(record);
  } else {
    queuedToasts = [...queuedToasts, record];
  }
  notify();
  return id;
}

export const toast = {
  success: (title: string, options?: ToastOptions) => enqueue('success', title, options),
  error: (title: string, options?: ToastOptions) => enqueue('error', title, options),
  info: (title: string, options?: ToastOptions) => enqueue('info', title, options),
  dismiss: (id?: string) => {
    if (!id) {
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
      visibleToasts = [];
      queuedToasts = [];
      notify();
      return;
    }

    pauseDismiss(id);
    const inQueue = queuedToasts.some((t) => t.id === id);
    if (inQueue) {
      queuedToasts = queuedToasts.filter((t) => t.id !== id);
      return;
    }

    visibleToasts = visibleToasts.map((t) =>
      t.id === id ? { ...t, leaving: true } : t
    );
    notify();

    window.setTimeout(() => {
      visibleToasts = visibleToasts.filter((t) => t.id !== id);
      promoteFromQueue();
      notify();
    }, 150);
  },
};

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === 'success') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M5.5 8.25 7.25 10 10.75 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === 'error') {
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

export function Toaster() {
  const [items, setItems] = useState<ToastRecord[]>(visibleToasts);

  useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <Portal>
      <div className="ui-toaster" aria-label="Notifications">
        {items.map((item) => (
          <div
            key={item.id}
            role={item.variant === 'error' ? 'alert' : 'status'}
            aria-live={item.variant === 'error' ? 'assertive' : 'polite'}
            className={`ui-toast ui-toast--${item.variant}`}
            data-leaving={item.leaving ? 'true' : undefined}
            onMouseEnter={() => pauseDismiss(item.id)}
            onMouseLeave={() => scheduleDismiss(item)}
            onFocus={() => pauseDismiss(item.id)}
            onBlur={() => scheduleDismiss(item)}
          >
            <span className="ui-toast__icon">
              <ToastIcon variant={item.variant} />
            </span>
            <div className="ui-toast__content">
              <p className="ui-toast__title">{item.title}</p>
              {item.description && (
                <p className="ui-toast__description">{item.description}</p>
              )}
            </div>
            <div className="ui-toast__actions">
              {item.action && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    item.action?.onClick();
                    toast.dismiss(item.id);
                  }}
                >
                  {item.action.label}
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                leadingIcon={<CloseIcon />}
                aria-label="Dismiss notification"
                onClick={() => toast.dismiss(item.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </Portal>
  );
}
