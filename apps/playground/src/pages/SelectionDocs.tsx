import React, { useEffect, useState } from 'react';
import { Button, Checkbox, Radio, RadioGroup, Switch } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

export function SelectionDocs() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [summaryFrequency, setSummaryFrequency] = useState('weekly');
  const [deployAlert, setDeployAlert] = useState(true);
  const [mentionsEnabled, setMentionsEnabled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Checkbox, Radio &amp; Switch</h1>
            <p className="docs-subtitle">
              Binary and single-choice selection controls. Accent blue appears only in checked or on states; unchecked and off states stay neutral.
            </p>
          </div>
          <div className="docs-header-controls">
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

        {/* Checkbox */}
        <section className="docs-section">
          <h2 className="docs-section-title">Checkbox</h2>
          <p className="docs-section-desc">
            Selects one or more independent options in a form or list. Supports an indeterminate mixed state.
          </p>
          <div className="docs-card">
            <div className="docs-state-grid">
              <div className="docs-state-cell">
                <span className="docs-state-label">default</span>
                <Checkbox label="Send weekly summary" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">hover</span>
                <Checkbox label="Send weekly summary" forcedState="hover" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">focus-visible</span>
                <Checkbox label="Notify on mentions" forcedState="focus-visible" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">checked</span>
                <Checkbox label="Email me when a deploy fails" defaultChecked />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">indeterminate</span>
                <Checkbox label="Send weekly summary" indeterminate />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">disabled</span>
                <Checkbox label="Notify on mentions" disabled defaultChecked />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">error</span>
                <Checkbox
                  label="Email me when a deploy fails"
                  error
                  errorText="Select at least one alert."
                />
              </div>
            </div>
            <div className="docs-row">
              <Checkbox label="Small (sm)" size="sm" defaultChecked />
              <Checkbox label="Medium (md)" size="md" defaultChecked />
              <Checkbox label="Large (lg)" size="lg" defaultChecked />
            </div>
          </div>
        </section>

        {/* Radio & RadioGroup */}
        <section className="docs-section">
          <h2 className="docs-section-title">Radio &amp; RadioGroup</h2>
          <p className="docs-section-desc">
            Selects one mutually exclusive option from a group. Arrow keys move selection within the group.
          </p>
          <div className="docs-card">
            <div className="docs-state-grid">
              <div className="docs-state-cell">
                <span className="docs-state-label">default</span>
                <Radio name="r-default" value="daily" label="Daily" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">hover</span>
                <Radio name="r-hover" value="weekly" label="Weekly" forcedState="hover" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">focus-visible</span>
                <Radio name="r-focus" value="never" label="Never" forcedState="focus-visible" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">checked</span>
                <Radio name="r-checked" value="weekly" label="Weekly" defaultChecked />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">disabled</span>
                <Radio name="r-disabled" value="daily" label="Daily" disabled defaultChecked />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">error</span>
                <Radio
                  name="r-error"
                  value="never"
                  label="Never"
                  error
                  errorText="Choose a digest cadence."
                />
              </div>
            </div>

            <div className="docs-row" style={{ alignItems: 'flex-start', gap: 'var(--ui-space-32)' }}>
              <RadioGroup
                label="Digest frequency"
                value={summaryFrequency}
                onChange={(val) => setSummaryFrequency(val)}
              >
                <Radio value="daily" label="Daily" />
                <Radio value="weekly" label="Weekly" />
                <Radio value="never" label="Never" />
              </RadioGroup>

              <RadioGroup label="Sizes" defaultValue="md" orientation="horizontal">
                <Radio value="sm" label="Small (sm)" size="sm" />
                <Radio value="md" label="Medium (md)" size="md" />
                <Radio value="lg" label="Large (lg)" size="lg" />
              </RadioGroup>
            </div>
          </div>
        </section>

        {/* Switch */}
        <section className="docs-section">
          <h2 className="docs-section-title">Switch</h2>
          <p className="docs-section-desc">
            Toggles an immediate setting on or off with <code className="docs-code">role=&quot;switch&quot;</code> and a 150ms thumb slide.
          </p>
          <div className="docs-card">
            <div className="docs-state-grid">
              <div className="docs-state-cell">
                <span className="docs-state-label">default</span>
                <Switch
                  label="Notify on mentions"
                  checked={mentionsEnabled}
                  onChange={(e) => setMentionsEnabled(e.target.checked)}
                />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">hover</span>
                <Switch label="Send weekly summary" forcedState="hover" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">focus-visible</span>
                <Switch label="Notify on mentions" forcedState="focus-visible" />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">checked</span>
                <Switch
                  label="Email me when a deploy fails"
                  checked={deployAlert}
                  onChange={(e) => setDeployAlert(e.target.checked)}
                />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">disabled</span>
                <Switch label="Send weekly summary" disabled defaultChecked />
              </div>
              <div className="docs-state-cell">
                <span className="docs-state-label">error</span>
                <Switch
                  label="Email me when a deploy fails"
                  error
                  errorText="Webhook target unreachable."
                />
              </div>
            </div>
            <div className="docs-row">
              <Switch label="Small (sm)" size="sm" defaultChecked />
              <Switch label="Medium (md)" size="md" defaultChecked />
              <Switch label="Large (lg)" size="lg" defaultChecked />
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
                    <code className="docs-code">Space</code>
                  </td>
                  <td>Toggles Checkbox and Switch; selects focused Radio.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">ArrowUp</code> / <code className="docs-code">ArrowDown</code>
                  </td>
                  <td>Moves selection between Radio items inside a <code className="docs-code">RadioGroup</code>.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">Tab</code> / <code className="docs-code">Shift+Tab</code>
                  </td>
                  <td>Moves focus into or out of a Checkbox, Switch, or entire <code className="docs-code">RadioGroup</code>.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">role=&quot;switch&quot;</code>
                  </td>
                  <td>Applied to Switch with <code className="docs-code">aria-checked</code> reflecting its boolean state.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-checked=&quot;mixed&quot;</code>
                  </td>
                  <td>Applied to Checkbox when <code className="docs-code">indeterminate</code> is true.</td>
                </tr>
                <tr>
                  <td>
                    <code className="docs-code">aria-invalid=&quot;true&quot;</code>
                  </td>
                  <td>Set on the native input when <code className="docs-code">error</code> is true, linked to <code className="docs-code">&lt;ErrorText&gt;</code>.</td>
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
              <li>Do not use a Checkbox for a single immediate on/off setting; use a Switch instead.</li>
              <li>Do not use a Switch inside a form that requires clicking a Save button to apply; use a Checkbox.</li>
              <li>Do not use RadioGroup for more than 5–6 options; use a Select instead.</li>
              <li>Do not render Checkbox, Radio, or Switch without a visible <code className="docs-code">label</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
