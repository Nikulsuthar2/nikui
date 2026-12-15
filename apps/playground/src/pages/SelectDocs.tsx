import React, { useState } from 'react';
import { Select, type SelectOption } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

const PLAN_OPTIONS: SelectOption[] = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise' },
];

const REGION_OPTIONS: SelectOption[] = [
  { value: 'eu-west', label: 'EU West' },
  { value: 'us-east', label: 'US East' },
  { value: 'ap-south', label: 'Asia Pacific' },
];

const TIMEZONE_OPTIONS: SelectOption[] = [
  { value: 'utc', label: 'UTC (Coordinated Universal Time)' },
  { value: 'est', label: 'America/New_York (EST)' },
  { value: 'cst', label: 'America/Chicago (CST)' },
  { value: 'pst', label: 'America/Los_Angeles (PST)' },
  { value: 'gmt', label: 'Europe/London (GMT)' },
  { value: 'cet', label: 'Europe/Berlin (CET)' },
  { value: 'ist', label: 'Asia/Kolkata (IST)' },
  { value: 'sg', label: 'Asia/Singapore (SGT)' },
  { value: 'jst', label: 'Asia/Tokyo (JST)' },
  { value: 'aest', label: 'Australia/Sydney (AEST)', disabled: true },
];

export function SelectDocs() {
  const [plan, setPlan] = useState('team');
  const [region, setRegion] = useState<string | undefined>(undefined);
  const [timezone, setTimezone] = useState('ist');

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Select</h1>
            <p className="docs-subtitle">
              ARIA combobox dropdown sharing Input trigger tokens, 36px option rows, and an optional searchable filter.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">States</h2>
          <p className="docs-section-desc">
            Covers closed, open, filled, placeholder, disabled, error, and searchable states.
          </p>
          <div className="docs-card">
            <div className="docs-input-grid" style={{ paddingBottom: 'var(--ui-space-48)' }}>
              <div className="docs-input-cell">
                <span className="docs-state-label">closed / filled</span>
                <Select
                  label="Plan"
                  options={PLAN_OPTIONS}
                  value={plan}
                  onChange={setPlan}
                  helperText="Billed monthly per seat."
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">placeholder</span>
                <Select
                  label="Region"
                  options={REGION_OPTIONS}
                  value={region}
                  onChange={setRegion}
                  placeholder="Choose deployment region"
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">disabled</span>
                <Select
                  label="Plan"
                  options={PLAN_OPTIONS}
                  defaultValue="enterprise"
                  disabled
                  helperText="Locked by organization contract."
                />
              </div>

              <div className="docs-input-cell">
                <span className="docs-state-label">error</span>
                <Select
                  label="Region"
                  options={REGION_OPTIONS}
                  error
                  errorText="Select a primary region."
                />
              </div>

              <div className="docs-input-cell" style={{ minHeight: '280px' }}>
                <span className="docs-state-label">open (scrolling)</span>
                <Select
                  label="Timezone"
                  options={TIMEZONE_OPTIONS}
                  value={timezone}
                  onChange={setTimezone}
                  defaultOpen
                />
              </div>

              <div className="docs-input-cell" style={{ minHeight: '320px' }}>
                <span className="docs-state-label">searchable</span>
                <Select
                  label="Region"
                  options={REGION_OPTIONS}
                  defaultValue="eu-west"
                  searchable
                />
              </div>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Sizes</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <Select label="Plan (sm)" size="sm" options={PLAN_OPTIONS} defaultValue="starter" />
              <Select label="Plan (md)" size="md" options={PLAN_OPTIONS} defaultValue="team" />
              <Select label="Plan (lg)" size="lg" options={PLAN_OPTIONS} defaultValue="enterprise" />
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
                  <td><code className="docs-code">Enter</code> / <code className="docs-code">Space</code></td>
                  <td>Opens the listbox menu, or selects the highlighted option when open.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">ArrowUp</code> / <code className="docs-code">ArrowDown</code></td>
                  <td>Moves the active highlight across enabled options.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Escape</code></td>
                  <td>Closes the menu and returns focus to the combobox trigger.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;combobox&quot;</code></td>
                  <td>Trigger exposes <code className="docs-code">aria-expanded</code>, <code className="docs-code">aria-controls</code>, and <code className="docs-code">aria-activedescendant</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;listbox&quot;</code></td>
                  <td>Menu container with <code className="docs-code">role=&quot;option&quot;</code> and <code className="docs-code">aria-selected</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Select for 2–4 always-visible choices; use RadioGroup instead.</li>
              <li>Do not use Select for binary toggles; use Switch or Checkbox.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
