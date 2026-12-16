import React, { useState } from 'react';
import { ColorPicker, DatePicker, DateRangePicker } from '@vibe-ui/react';
import './ButtonDocs.css';

export function ColorPickerDocs() {
  const [brandColor, setBrandColor] = useState('#0A84FF');
  const [alphaColor, setAlphaColor] = useState('#34C759');
  const [releaseDate, setReleaseDate] = useState<Date | null>(new Date(2026, 11, 16));
  const [billingWindow, setBillingWindow] = useState<{ start: Date | null; end: Date | null }>({
    start: new Date(2026, 11, 10),
    end: new Date(2026, 11, 18),
  });

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">ColorPicker &amp; DatePickers</h1>
            <p className="docs-subtitle">
              2D saturation/brightness ColorPicker (with Hue/Alpha sliders and hex round-trip) plus Calendar-backed DatePicker and DateRangePicker.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">ColorPicker</h2>
          <div className="docs-card">
            <div className="docs-row" style={{ gap: 'var(--ui-space-24)' }}>
              <ColorPicker
                label="Accent color (hex)"
                value={brandColor}
                onChange={setBrandColor}
              />
              <ColorPicker
                label="Status tint (alpha + rgb)"
                value={alphaColor}
                onChange={setAlphaColor}
                showAlpha
                format="rgb"
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">DatePicker &amp; DateRangePicker (wrapping Calendar)</h2>
          <div className="docs-card">
            <div className="docs-row">
              <DatePicker label="Release date" value={releaseDate} onChange={setReleaseDate} />
              <DateRangePicker
                label="Billing window"
                start={billingWindow.start}
                end={billingWindow.end}
                onChange={setBillingWindow}
              />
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
                  <td><code className="docs-code">Arrow keys</code> (2D area)</td>
                  <td>Moves saturation/brightness by 1%; <code className="docs-code">Shift+Arrow</code> moves by 10%.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;slider&quot;</code></td>
                  <td>Exposes <code className="docs-code">aria-valuetext</code> for the 2D saturation/brightness area.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Escape</code></td>
                  <td>Closes the popover and returns focus to the color swatch trigger.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Never use a native <code className="docs-code">&lt;input type=&quot;color&quot;&gt;</code> in place of ColorPicker.</li>
              <li>Do not use arbitrary colors outside the semantic palette for primary UI controls.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
