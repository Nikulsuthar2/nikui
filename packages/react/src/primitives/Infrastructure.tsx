import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ShapePreset, ThemeMode } from '@vibe-ui/theme';
import './Infrastructure.css';

/* ==========================================================================
   ThemeProvider & useTheme
   ========================================================================== */

export interface ThemeContextValue {
  shape: ShapePreset;
  setShape: (shape: ShapePreset) => void;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  defaultShape?: ShapePreset;
  defaultMode?: ThemeMode;
  /** Optional localStorage key; library never writes to storage unless provided. */
  storageKey?: string;
  children: React.ReactNode;
}

function getSystemMode(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function ThemeProvider({
  defaultShape = 'rounded',
  defaultMode,
  storageKey,
  children,
}: ThemeProviderProps) {
  const [shape, setShapeState] = useState<ShapePreset>(() => {
    if (storageKey && typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(`${storageKey}:shape`) as ShapePreset | null;
        if (saved) return saved;
      } catch {
        // ignore storage errors
      }
    }
    return defaultShape;
  });

  const [mode, setModeState] = useState<ThemeMode>(() => {
    if (storageKey && typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(`${storageKey}:mode`) as ThemeMode | null;
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {
        // ignore storage errors
      }
    }
    return defaultMode ?? getSystemMode();
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-shape', shape);
  }, [shape]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  const setShape = (next: ShapePreset) => {
    setShapeState(next);
    if (storageKey && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(`${storageKey}:shape`, next);
      } catch {
        // ignore storage errors
      }
    }
  };

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    if (storageKey && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(`${storageKey}:mode`, next);
      } catch {
        // ignore storage errors
      }
    }
  };

  return (
    <ThemeContext.Provider value={{ shape, setShape, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

/* ==========================================================================
   Portal
   ========================================================================== */

export function Portal({
  children,
  container,
}: {
  children: React.ReactNode;
  container?: Element | null;
}) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, container ?? document.body);
}

/* ==========================================================================
   FocusScope
   ========================================================================== */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export interface FocusScopeProps {
  active?: boolean;
  trap?: boolean;
  restoreFocus?: boolean;
  autoFocus?: boolean;
  children: React.ReactNode;
}

export function FocusScope({
  active = true,
  trap = true,
  restoreFocus = true,
  autoFocus = true,
  children,
}: FocusScopeProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    if (autoFocus && scopeRef.current) {
      const focusables = scopeRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        const fallback = scopeRef.current.firstElementChild as HTMLElement | null;
        fallback?.focus();
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!trap || event.key !== 'Tab' || !scopeRef.current) return;
      const focusables = Array.from(
        scopeRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (restoreFocus) {
        previousFocusRef.current?.focus();
      }
    };
  }, [active, trap, restoreFocus, autoFocus]);

  return (
    <div ref={scopeRef} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}

/* ==========================================================================
   Container, Section, AspectRatio, VisuallyHidden
   ========================================================================== */

export function Container({
  maxWidth = 'page',
  children,
  className = '',
}: {
  maxWidth?: 'page' | 'form' | 'narrow' | 'full';
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`ui-container ui-container--${maxWidth} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function Section({
  title,
  description,
  children,
  className = '',
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`ui-section ${className}`.trim()}>
      {(title || description) && (
        <div className="ui-section__header">
          {title && <h2 className="ui-section__title">{title}</h2>}
          {description && <p className="ui-section__description">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

const RATIO_MAP = {
  '1:1': '1 / 1',
  '4:3': '4 / 3',
  '16:9': '16 / 9',
  '3:2': '3 / 2',
} as const;

export function AspectRatio({
  ratio = '16:9',
  children,
  className = '',
}: {
  ratio?: keyof typeof RATIO_MAP;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`ui-aspect-ratio ${className}`.trim()}
      style={{ aspectRatio: RATIO_MAP[ratio] }}
    >
      {children}
    </div>
  );
}

export function VisuallyHidden({ children }: { children: React.ReactNode }) {
  return <span className="ui-visually-hidden">{children}</span>;
}
