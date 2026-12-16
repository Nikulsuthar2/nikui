import React, { useState } from 'react';
import { Calendar, type DateRangeValue } from '@vibe-ui/react';
import './ButtonDocs.css';

export function CalendarDocs() {
  const [single, setSingle] = useState<Date | null>(new Date(2026, 11, 16));
  const [range, setRange] = useState<DateRangeValue>({
    start: new Date(2026, 11, 10),
    end: new Date(2026, 11, 18),
  });

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Calendar</h1>
            <p className="docs-subtitle">
              Standalone month grid supporting single and range selection, min/max dates, and full keyboard navigation.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Single &amp; Range Modes</h2>
          <div className="docs-card">
            <div className="docs-row" style={{ alignItems: 'flex-start', gap: 'var(--ui-space-24)' }}>
              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  mode=&quot;single&quot; (Sunday start)
                </div>
                <Calendar
                  mode="single"
                  value={single}
                  onChange={setSingle}
                  disabledDates={[new Date(2026, 11, 25)]}
                />
              </div>
              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  mode=&quot;range&quot; (Monday start)
                </div>
                <Calendar
                  mode="range"
                  value={range}
                  onChange={setRange}
                  weekStartsOn={1}
                />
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
                  <th>Key</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">Arrow keys</code></td>
                  <td>Moves focus day-by-day or week-by-week across the grid.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">PageUp</code> / <code className="docs-code">PageDown</code></td>
                  <td>Moves focus to the previous or next month.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Home</code> / <code className="docs-code">End</code></td>
                  <td>Jumps to the start or end of the current week.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Enter</code> / <code className="docs-code">Space</code></td>
                  <td>Selects the focused date.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Calendar directly when a compact field trigger is needed; use DatePicker or DateRangePicker.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
