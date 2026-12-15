import React, { useState } from 'react';
import { Button, Textarea } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

export function TextareaDocs() {
  const [notes, setNotes] = useState(
    'v2.14.3 adds idempotent webhook retries and 36px touch targets across all form controls.'
  );

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Textarea</h1>
            <p className="docs-subtitle">
              Multi-line text field sharing Input tokens, minimum 3 lines, optional auto-grow, and character count.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">States</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <div className="docs-input-cell">
                <span className="docs-state-label">default</span>
                <Textarea
                  label="Release notes"
                  placeholder="Summarize changes in this release"
                  helperText="Shown on the changelog."
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">hover</span>
                <Textarea
                  label="Incident summary"
                  placeholder="Describe root cause"
                  forcedState="hover"
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">focus-visible</span>
                <Textarea
                  label="Webhook description"
                  placeholder="Target endpoint purpose"
                  forcedState="focus-visible"
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">filled (autoGrow + count)</span>
                <Textarea
                  label="Release notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  autoGrow
                  showCount
                  maxLength={240}
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">disabled</span>
                <Textarea
                  label="Audit note"
                  defaultValue="Locked after compliance sign-off."
                  disabled
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">readonly</span>
                <Textarea
                  label="System log"
                  defaultValue="2026-12-15 18:10 UTC — Health check passed on eu-west-2."
                  readOnly
                />
              </div>
              <div className="docs-input-cell">
                <span className="docs-state-label">error</span>
                <Textarea
                  label="Incident summary"
                  defaultValue="Outage."
                  error
                  errorText="Include impact and mitigation steps."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Sizes &amp; resizable</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <Textarea label="Compact (sm)" size="sm" placeholder="Short note" />
              <Textarea label="Default (md)" size="md" placeholder="Standard note" />
              <Textarea label="Large (lg, resizable)" size="lg" resizable placeholder="Drag bottom edge to resize" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Comparison with Button</h2>
          <div className="docs-card">
            <div className="docs-compare-row">
              <div className="docs-compare-field">
                <Textarea
                  label="Deployment comment"
                  defaultValue="Verified on staging-eu-west-1."
                  showCount
                  maxLength={160}
                />
              </div>
              <Button variant="primary">Publish note</Button>
            </div>
          </div>
        </section>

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
                  <td><code className="docs-code">Tab</code> / <code className="docs-code">Shift+Tab</code></td>
                  <td>Moves focus into and out of the textarea.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Enter</code></td>
                  <td>Inserts a newline inside the textarea.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">aria-invalid=&quot;true&quot;</code></td>
                  <td>Set when <code className="docs-code">error</code> is true, linked to <code className="docs-code">&lt;ErrorText&gt;</code> via <code className="docs-code">aria-describedby</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Textarea for single-line values such as email or search; use Input instead.</li>
              <li>Do not use placeholder text as a replacement for a visible <code className="docs-code">label</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
