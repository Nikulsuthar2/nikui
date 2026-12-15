import React, { useEffect, useState } from 'react';
import { Button, Input, type InputRadius } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

const SHAPE_OPTIONS: InputRadius[] = ['capsule', 'rounded', 'square', 'sharp'];

export function InputDocs() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [shape, setShape] = useState<InputRadius>('rounded');
  const [searchQuery, setSearchQuery] = useState('billing-api');
  const [inviteEmail, setInviteEmail] = useState('maya.chen@northstar.io');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-shape', shape);
  }, [shape]);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Input</h1>
            <p className="docs-subtitle">
              Single-line text field with label, helper or error text, and optional clear action. Shares control radius and 3px focus halo with Button.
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

        {/* All 7 States */}
        <section className="docs-section">
          <h2 className="docs-section-title">States</h2>
          <p className="docs-section-desc">
            Covers default, hover, focus-visible, filled, disabled, readonly, and error states without changing the field&apos;s label or value.
          </p>
          <div className="docs-card">
            <div className="docs-input-grid">
              <div className="docs-input-cell">
                <span className="docs-state-label">default</span>
                <Input
                  label="Work email"
                  placeholder="name@company.com"
                  helperText="Used for deployment alerts."
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">hover</span>
                <Input
                  label="Search projects"
                  placeholder="Filter by repo"
                  forcedState="hover"
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">focus-visible</span>
                <Input
                  label="Invoice number"
                  placeholder="INV-2048"
                  forcedState="focus-visible"
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">filled (clearable)</span>
                <Input
                  label="Search projects"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  clearable
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">disabled</span>
                <Input
                  label="Work email"
                  defaultValue="ops@northstar.io"
                  disabled
                  helperText="Managed by SSO."
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">readonly</span>
                <Input
                  label="Invoice number"
                  defaultValue="INV-2048"
                  readOnly
                  clearable
                  helperText="Issued on Dec 12, 2026."
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">error</span>
                <Input
                  label="Work email"
                  defaultValue="alex@personal"
                  error
                  errorText="Use a verified company domain."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Sizes */}
        <section className="docs-section">
          <h2 className="docs-section-title">Sizes</h2>
          <p className="docs-section-desc">
            Sizes differ only in height, padding, and font size. Minimum 36px touch target and 14px font size.
          </p>
          <div className="docs-card">
            <div className="docs-input-grid">
              <Input
                label="Search projects (sm)"
                size="sm"
                defaultValue="core-tokens"
                clearable
              />
              <Input
                label="Work email (md)"
                size="md"
                placeholder="name@company.com"
              />
              <Input
                label="Invoice number (lg)"
                size="lg"
                defaultValue="INV-2048"
              />
            </div>
          </div>
        </section>

        {/* Radius Presets */}
        <section className="docs-section">
          <h2 className="docs-section-title">Radius presets</h2>
          <p className="docs-section-desc">
            Follows the root <code className="docs-code">data-shape</code> preset by default, or accepts a per-instance <code className="docs-code">radius</code> prop.
          </p>
          <div className="docs-card">
            <div className="docs-input-grid">
              {SHAPE_OPTIONS.map((preset) => (
                <Input
                  key={preset}
                  label={`Work email (${preset})`}
                  radius={preset}
                  placeholder="name@company.com"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Side-by-side comparison with Button */}
        <section className="docs-section">
          <h2 className="docs-section-title">Side-by-side with Button</h2>
          <p className="docs-section-desc">
            Both controls share <code className="docs-code">--radius-control</code>, 4px grid spacing, and the 3px focus halo.
          </p>
          <div className="docs-card">
            <div className="docs-compare-row">
              <div className="docs-compare-field">
                <Input
                  label="Work email"
                  size="md"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  clearable
                />
              </div>
              <Button variant="primary" size="md">
                Send invite
              </Button>
              <Button variant="secondary" size="md">
                Copy link
              </Button>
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
                  <td>Moves focus between the input and its clear button (when visible).</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">Escape</code>
                  </td>
                  <td>Clears the current value when <code className="docs-code">clearable</code> is true and the field is editable.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">htmlFor</code> / <code className="docs-code">id</code>
                  </td>
                  <td>Associates the visible <code className="docs-code">&lt;label&gt;</code> with the <code className="docs-code">&lt;input&gt;</code> automatically.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-invalid=&quot;true&quot;</code>
                  </td>
                  <td>Set on the input when <code className="docs-code">error</code> is true; <code className="docs-code">aria-describedby</code> links to <code className="docs-code">&lt;ErrorText&gt;</code>.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-label</code> (clear)
                  </td>
                  <td>Clear button exposes a descriptive label such as <code className="docs-code">Clear work email</code>.</td>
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
              <li>Do not use Input for multi-line notes or descriptions; use a textarea instead.</li>
              <li>Do not use Input for selecting from a fixed set of known options; use a select or radio group.</li>
              <li>Do not use placeholder text as a replacement for a visible <code className="docs-code">label</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
