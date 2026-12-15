import React, { useEffect, useState } from 'react';
import { Button, ErrorText, type ButtonRadius, type ButtonVariant } from '@vibe-ui/react';
import './ButtonDocs.css';

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2.5v7.5m0 0-3-3m3 3 3-3M2.5 11.5v1a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 3.25v9.5M3.25 8h9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 4.5h11M6 4.5V3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v1.5m-6 0 .75 8.5a1 1 0 0 0 1 .9h4.5a1 1 0 0 0 1-.9l.75-8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Save changes' },
  { variant: 'secondary', label: 'Export CSV' },
  { variant: 'ghost', label: 'Edit filters' },
  { variant: 'danger', label: 'Delete workspace' },
];

const STATE_COPY: Record<
  ButtonVariant,
  {
    default: string;
    hover: string;
    active: string;
    focus: string;
    disabled: string;
    loading: string;
    error: string;
    errorMessage: string;
  }
> = {
  primary: {
    default: 'Save draft',
    hover: 'Update role',
    active: 'Sync repo',
    focus: 'Apply rule',
    disabled: 'Archive',
    loading: 'Saving...',
    error: 'Save draft',
    errorMessage: "Couldn't save. Try again.",
  },
  secondary: {
    default: 'Export CSV',
    hover: 'Open logs',
    active: 'Copy token',
    focus: 'Reset key',
    disabled: 'Download',
    loading: 'Exporting...',
    error: 'Export CSV',
    errorMessage: "Couldn't export. Try again.",
  },
  ghost: {
    default: 'Learn more',
    hover: 'View diff',
    active: 'Skip step',
    focus: 'Clear cache',
    disabled: 'Hide panel',
    loading: 'Checking...',
    error: 'Learn more',
    errorMessage: "Couldn't load. Try again.",
  },
  danger: {
    default: 'Delete key',
    hover: 'Revoke',
    active: 'Remove',
    focus: 'Terminate',
    disabled: 'Erase',
    loading: 'Deleting...',
    error: 'Delete key',
    errorMessage: "Couldn't delete. Try again.",
  },
};

const SHAPE_OPTIONS: ButtonRadius[] = ['capsule', 'rounded', 'square', 'sharp'];

export function ButtonDocs() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [shape, setShape] = useState<ButtonRadius>('rounded');
  const [deployStatus, setDeployStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-shape', shape);
  }, [shape]);

  const handleDeploy = () => {
    if (deployStatus === 'loading') return;
    setDeployStatus('loading');
    window.setTimeout(() => {
      setDeployStatus((prev) => (prev === 'loading' ? 'error' : 'success'));
    }, 900);
  };

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Button</h1>
            <p className="docs-subtitle">
              Triggers an immediate action or state change. Capsule shape, neutral primary fill, and 36px minimum touch target.
            </p>
          </div>
          <div className="docs-header-controls">
            <div className="docs-shape-switcher" role="group" aria-label="Shape preset">
              {SHAPE_OPTIONS.map((option) => (
                <Button
                  key={option}
                  variant={shape === option ? 'primary' : 'ghost'}
                  size="sm"
                  aria-pressed={shape === option}
                  onClick={() => setShape(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </Button>
          </div>
        </header>

        {/* Variants */}
        <section className="docs-section">
          <h2 className="docs-section-title">Variants</h2>
          <p className="docs-section-desc">
            Primary uses near-black fill (inverted in dark mode). Accent blue is reserved for ghost buttons and focus halos.
          </p>
          <div className="docs-card">
            <div className="docs-row">
              {VARIANTS.map(({ variant, label }) => (
                <Button key={variant} variant={variant}>
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* All 7 States */}
        <section className="docs-section">
          <h2 className="docs-section-title">States (all seven)</h2>
          <p className="docs-section-desc">
            Error is layered on each variant (red border and icon plus message) rather than replacing the variant with a solid red fill.
          </p>
          {(['primary', 'secondary', 'ghost', 'danger'] as const).map((variant) => {
            const copy = STATE_COPY[variant];
            return (
              <div key={variant} className="docs-card">
                <div className="docs-example-title">{variant}</div>
                <div className="docs-state-grid">
                  <div className="docs-state-cell">
                    <span className="docs-state-label">default</span>
                    <Button variant={variant}>{copy.default}</Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">hover</span>
                    <Button variant={variant} forcedState="hover">
                      {copy.hover}
                    </Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">active</span>
                    <Button variant={variant} forcedState="active">
                      {copy.active}
                    </Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">focus-visible</span>
                    <Button variant={variant} forcedState="focus-visible">
                      {copy.focus}
                    </Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">disabled</span>
                    <Button variant={variant} disabled>
                      {copy.disabled}
                    </Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">loading</span>
                    <Button variant={variant} loading>
                      {copy.loading}
                    </Button>
                  </div>
                  <div className="docs-state-cell">
                    <span className="docs-state-label">error</span>
                    <Button variant={variant} error aria-describedby={`${variant}-err-msg`}>
                      {copy.error}
                    </Button>
                    <ErrorText id={`${variant}-err-msg`}>{copy.errorMessage}</ErrorText>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Sizes & Icons */}
        <section className="docs-section">
          <h2 className="docs-section-title">Sizes and icons</h2>
          <p className="docs-section-desc">
            Sizes differ only in height, padding, and font size. Icon-only buttons expose a hover surface, focus halo, and explicit <code className="docs-code">aria-label</code>.
          </p>
          <div className="docs-card">
            <div className="docs-row">
              <Button variant="secondary" size="sm">
                Compact (sm)
              </Button>
              <Button variant="secondary" size="md">
                Default (md)
              </Button>
              <Button variant="secondary" size="lg">
                Large (lg)
              </Button>
              <Button variant="secondary" leadingIcon={<DownloadIcon />}>
                Download statement
              </Button>
              <Button variant="primary" leadingIcon={<PlusIcon />}>
                New API key
              </Button>
            </div>
            <div className="docs-row">
              <div className="docs-icon-item">
                <Button
                  variant="ghost"
                  leadingIcon={<TrashIcon />}
                  aria-label="Remove webhook endpoint"
                />
                <span className="docs-state-label">aria-label=&quot;Remove webhook endpoint&quot;</span>
              </div>
              <div className="docs-icon-item">
                <Button
                  variant="secondary"
                  leadingIcon={<PlusIcon />}
                  forcedState="focus-visible"
                  aria-label="Add team member"
                />
                <span className="docs-state-label">focus-visible + aria-label=&quot;Add team member&quot;</span>
              </div>
            </div>
            <p className="docs-section-desc">
              Avoid mixing different button shapes on the same screen; use one <code className="docs-code">data-shape</code> preset consistently across a view.
            </p>
          </div>
        </section>

        {/* Realistic Usage Example */}
        <section className="docs-section">
          <h2 className="docs-section-title">Usage example</h2>
          <div className="docs-card">
            <div className="docs-example-bar">
              <div className="docs-example-meta">
                <span className="docs-example-title">Release v2.14.3 to prod-eu-west-2</span>
                <span className="docs-example-detail">
                  Invoice #INV-2048 ($1,420.50) cleared. 14 migrations pending.
                </span>
                {deployStatus === 'error' && (
                  <ErrorText id="deploy-error-msg">
                    Health check timed out on node-03. Retry deployment.
                  </ErrorText>
                )}
              </div>
              <div className="docs-row">
                <Button variant="ghost" onClick={() => setDeployStatus('idle')}>
                  Discard draft
                </Button>
                <Button
                  variant="primary"
                  loading={deployStatus === 'loading'}
                  error={deployStatus === 'error'}
                  aria-describedby={deployStatus === 'error' ? 'deploy-error-msg' : undefined}
                  onClick={handleDeploy}
                >
                  Deploy release
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Keyboard & ARIA */}
        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Input / Attribute</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code className="docs-code">Tab</code> / <code className="docs-code">Shift+Tab</code>
                  </td>
                  <td>Moves focus to and from the button when not natively disabled.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">Enter</code> / <code className="docs-code">Space</code>
                  </td>
                  <td>Activates the button unless <code className="docs-code">disabled</code> or <code className="docs-code">loading</code> is true.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-busy=&quot;true&quot;</code>
                  </td>
                  <td>Applied automatically when <code className="docs-code">loading</code> is true; button remains focusable so screen readers announce status.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-invalid=&quot;true&quot;</code>
                  </td>
                  <td>Applied automatically when <code className="docs-code">error</code> is true.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">type=&quot;button&quot;</code>
                  </td>
                  <td>Default button type to prevent accidental form submissions.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* When not to use this */}
        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use a Button for navigation between routes or external URLs; use a link (<code className="docs-code">&lt;a&gt;</code>) instead.</li>
              <li>Do not place multiple <code className="docs-code">primary</code> buttons in the same section or toolbar; keep one clear primary action.</li>
              <li>Do not use icon-only buttons without an explicit <code className="docs-code">aria-label</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
