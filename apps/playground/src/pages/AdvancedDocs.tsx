import React, { useState } from 'react';
import {
  BarChart,
  Button,
  DatePicker,
  DateRangePicker,
  FileUpload,
  Slider,
  type UploadedFileItem,
} from '@vibe-ui/react';
import './ButtonDocs.css';

const CHART_DATA = [
  { label: 'Mon', primary: 42, secondary: 28 },
  { label: 'Tue', primary: 68, secondary: 44 },
  { label: 'Wed', primary: 54, secondary: 39 },
  { label: 'Thu', primary: 89, secondary: 51 },
  { label: 'Fri', primary: 73, secondary: 47 },
];

export function AdvancedDocs({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [concurrency, setConcurrency] = useState(8);
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 15));
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({
    start: new Date(2026, 11, 10),
    end: new Date(2026, 11, 18),
  });
  const [files, setFiles] = useState<UploadedFileItem[]>([
    { id: '1', name: 'invoice-INV-2048.pdf', sizeLabel: '248 KB', progress: 100 },
    { id: '2', name: 'webhook-payload.json', sizeLabel: '42 KB', progress: 64 },
  ]);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">DatePicker, Slider, FileUpload, Chart &amp; CommandPalette</h1>
            <p className="docs-subtitle">
              Complex interactive controls built on Popover, Dialog, ListView, and Progress tokens.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={onOpenPalette}>
            Open CommandPalette (⌘K)
          </Button>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">DatePicker &amp; DateRangePicker</h2>
          <div className="docs-card">
            <div className="docs-row">
              <DatePicker label="Release date" value={date} onChange={setDate} />
              <DateRangePicker
                label="Billing window"
                start={range.start}
                end={range.end}
                onChange={setRange}
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Slider</h2>
          <div className="docs-card">
            <Slider
              label="Worker concurrency"
              min={1}
              max={32}
              value={concurrency}
              onChange={setConcurrency}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">FileUpload</h2>
          <div className="docs-card">
            <FileUpload
              files={files}
              onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
              onFilesSelected={(list) => {
                const next = Array.from(list).map((file, i) => ({
                  id: `${Date.now()}-${i}`,
                  name: file.name,
                  sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
                  progress: 100,
                }));
                setFiles((prev) => [...prev, ...next]);
              }}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Chart wrapper (BarChart)</h2>
          <div className="docs-card">
            <BarChart data={CHART_DATA} />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Slider when exact numeric entry is required; pair or replace with Input.</li>
              <li>Do not use DatePicker for well-known birthdates; use segmented text inputs.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
