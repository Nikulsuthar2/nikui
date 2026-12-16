import React, { useState } from 'react';
import {
  Input,
  NumberInput,
  OTPInput,
  PasswordInput,
  PhoneInput,
  RangeInput,
  SearchInput,
  toast,
} from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

export function InputExtensionsDocs() {
  const [search, setSearch] = useState('billing-api');
  const [seats, setSeats] = useState(5);
  const [range, setRange] = useState({ min: 100, max: 450 });
  const [otp, setOtp] = useState('482');

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Input Extensions</h1>
            <p className="docs-subtitle">
              SearchInput, PasswordInput, NumberInput, RangeInput, OTPInput, and PhoneInput built on Input and Select.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">SearchInput &amp; PasswordInput</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <Input label="Base Input (reference)" placeholder="name@company.com" />
              <SearchInput
                label="Search projects"
                value={search}
                onChange={setSearch}
                onSubmit={(val) => toast.info(`Searching "${val}"`)}
              />
              <PasswordInput
                label="API secret"
                defaultValue="sk_live_99482a"
                helperText="Toggle visibility without losing focus."
              />
              <PasswordInput
                label="Current password (error)"
                defaultValue="1234"
                error
                errorText="Password must be at least 12 characters."
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">NumberInput &amp; RangeInput</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <NumberInput
                label="Team seats (stacked, 1–20)"
                min={1}
                max={20}
                value={seats}
                onChange={setSeats}
              />
              <NumberInput
                label="Retries (inline, 0–5)"
                variant="inline"
                min={0}
                max={5}
                defaultValue={2}
              />
              <RangeInput
                label="Invoice filter ($)"
                minValue={range.min}
                maxValue={range.max}
                onChange={setRange}
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">OTPInput &amp; PhoneInput</h2>
          <div className="docs-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-24)' }}>
              <OTPInput
                label="Two-factor code (try paste or Backspace)"
                length={6}
                value={otp}
                onChange={setOtp}
                onComplete={(code) => toast.success(`Verified code ${code}`)}
              />
              <OTPInput
                label="Expired code (error)"
                length={4}
                value="1902"
                error
                errorText="Verification code expired."
              />
              <div style={{ maxWidth: '360px' }}>
                <PhoneInput label="On-call phone" defaultValue="" />
              </div>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Control / Key</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">SearchInput</code> (<code className="docs-code">Escape</code>)</td>
                  <td>Clears the query; <code className="docs-code">Enter</code> invokes <code className="docs-code">onSubmit</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">PasswordInput</code></td>
                  <td>Toggle button exposes <code className="docs-code">aria-pressed</code> and returns focus to the input.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">NumberInput</code> (<code className="docs-code">ArrowUp/Down</code>)</td>
                  <td>Steps value by <code className="docs-code">step</code>; holding stepper repeats after 400ms.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">OTPInput</code></td>
                  <td><code className="docs-code">role=&quot;group&quot;</code>, <code className="docs-code">Digit X of Y</code> labels, paste fill, Backspace &amp; arrow navigation.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use NumberInput for credit card numbers or ZIP codes; use Input instead.</li>
              <li>Do not put a separate Submit button inside SearchInput.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
