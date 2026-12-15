import React, { useState } from 'react';
import {
  Button,
  ErrorText,
  FocusRing,
  HelperText,
  Label,
  Spinner,
  Tabs,
  type ButtonRadius,
} from '@vibe-ui/react';
import './ButtonDocs.css';

const COLOR_TOKENS = [
  { name: '--ui-bg-canvas', role: 'bg-canvas', usage: 'Page background, inputs, cards' },
  { name: '--ui-bg-subtle', role: 'bg-subtle', usage: 'Cards, secondary buttons, tracks' },
  { name: '--ui-bg-hover', role: 'bg-hover', usage: 'Hover on subtle surfaces' },
  { name: '--ui-border', role: 'border', usage: '1px dividers and outlines' },
  { name: '--ui-text-primary', role: 'text-primary', usage: 'Body text, primary button fill' },
  { name: '--ui-text-secondary', role: 'text-secondary', usage: 'Captions, helper text, inactive tabs' },
  { name: '--ui-accent', role: 'accent', usage: 'Links, toggles, selected states, focus' },
  { name: '--ui-accent-subtle', role: 'accent-subtle', usage: 'Selected row, active nav, ghost hover' },
  { name: '--ui-danger', role: 'danger', usage: 'Destructive buttons, error text' },
  { name: '--ui-success', role: 'success', usage: 'Confirmations only' },
];

const TYPE_STEPS = [
  { size: 12, sample: '12px — Helper text and table headers' },
  { size: 13, sample: '13px — Breadcrumbs and compact descriptions' },
  { size: 14, sample: '14px — Default body, inputs, and buttons' },
  { size: 16, sample: '16px — Card titles and section headings' },
  { size: 18, sample: '18px — Dialog and sheet titles' },
  { size: 20, sample: '20px — Mobile page titles' },
  { size: 24, sample: '24px — Desktop page titles and stat values' },
  { size: 32, sample: '32px — Docs display headings' },
];

const SPACING_STEPS = [4, 8, 12, 16, 24, 32, 48];

export function FoundationsDocs() {
  const [previewShape, setPreviewShape] = useState<ButtonRadius>('rounded');
  const [motionStep, setMotionStep] = useState<'a' | 'b'>('a');

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Foundations</h1>
            <p className="docs-subtitle">
              Tokens, radius presets, elevation, motion curves, and shared primitives from DESIGN.md.
            </p>
          </div>
        </header>

        {/* Palette */}
        <section className="docs-section">
          <h2 className="docs-section-title">Color palette</h2>
          <div className="docs-card">
            <div className="docs-state-grid">
              {COLOR_TOKENS.map((t) => (
                <div key={t.name} className="docs-state-cell" style={{ minHeight: 'auto' }}>
                  <div
                    style={{
                      width: '100%',
                      height: 'var(--ui-space-32)',
                      backgroundColor: `var(${t.name})`,
                      border: 'var(--ui-elevation-0-border)',
                      borderRadius: 'var(--radius-control)',
                    }}
                  />
                  <span className="docs-state-label">{t.role}</span>
                  <span style={{ fontSize: 'var(--ui-font-size-12)', color: 'var(--ui-text-secondary)' }}>
                    {t.usage}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="docs-section">
          <h2 className="docs-section-title">Typography scale</h2>
          <div className="docs-card">
            {TYPE_STEPS.map((step) => (
              <div
                key={step.size}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 'var(--ui-space-16)',
                  paddingBottom: 'var(--ui-space-8)',
                  borderBottom: 'var(--ui-elevation-0-border)',
                }}
              >
                <span className="docs-state-label" style={{ minWidth: '48px' }}>
                  {step.size}px
                </span>
                <span
                  style={{
                    fontSize: `var(--ui-font-size-${step.size})`,
                    lineHeight: `var(--ui-line-height-${step.size})`,
                    fontWeight: step.size >= 16 ? 'var(--ui-font-weight-semibold)' : 'var(--ui-font-weight-regular)',
                  }}
                >
                  {step.sample}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Spacing */}
        <section className="docs-section">
          <h2 className="docs-section-title">Spacing scale (4px grid)</h2>
          <div className="docs-card">
            {SPACING_STEPS.map((px) => (
              <div key={px} style={{ display: 'flex', alignItems: 'center', gap: 'var(--ui-space-12)' }}>
                <span className="docs-state-label" style={{ minWidth: '48px' }}>
                  {px}px
                </span>
                <div
                  style={{
                    width: `var(--ui-space-${px})`,
                    height: 'var(--ui-space-12)',
                    backgroundColor: 'var(--ui-accent)',
                    borderRadius: 'calc(var(--ui-space-4) / 2)',
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Radius presets */}
        <section className="docs-section">
          <h2 className="docs-section-title">Radius presets (live preview)</h2>
          <div className="docs-card" data-shape={previewShape}>
            <Tabs
              variant="segmented"
              value={previewShape}
              onValueChange={(v) => setPreviewShape(v as ButtonRadius)}
              items={[
                { value: 'capsule', label: 'Capsule' },
                { value: 'rounded', label: 'Rounded' },
                { value: 'square', label: 'Square' },
                { value: 'sharp', label: 'Sharp' },
              ]}
            />
            <div className="docs-row">
              <Button variant="primary">Primary control</Button>
              <Button variant="secondary">Secondary control</Button>
              <div
                style={{
                  padding: 'var(--ui-space-16)',
                  backgroundColor: 'var(--ui-bg-canvas)',
                  border: 'var(--ui-elevation-0-border)',
                  borderRadius: 'var(--radius-container)',
                }}
              >
                Container (`--radius-container`)
              </div>
            </div>
          </div>
        </section>

        {/* Elevation & Motion */}
        <section className="docs-section">
          <h2 className="docs-section-title">Elevation &amp; Motion</h2>
          <div className="docs-card">
            <div className="docs-row">
              <div
                style={{
                  padding: 'var(--ui-space-16)',
                  backgroundColor: 'var(--ui-bg-canvas)',
                  border: 'var(--ui-elevation-0-border)',
                  boxShadow: 'var(--ui-elevation-0-shadow)',
                  borderRadius: 'var(--radius-container)',
                }}
              >
                Level 0 (resting, no shadow)
              </div>
              <div
                style={{
                  padding: 'var(--ui-space-16)',
                  backgroundColor: 'var(--ui-bg-canvas)',
                  border: 'var(--ui-elevation-2-border)',
                  boxShadow: 'var(--ui-elevation-2-shadow)',
                  borderRadius: 'var(--radius-container)',
                }}
              >
                Level 1 (floating, 1px border + soft shadow)
              </div>
            </div>
            <div className="docs-row">
              <Button variant="primary">Hold to test 70ms/180ms press</Button>
              <Tabs
                variant="segmented"
                value={motionStep}
                onValueChange={(v) => setMotionStep(v as 'a' | 'b')}
                items={[
                  { value: 'a', label: '250ms indicator A' },
                  { value: 'b', label: '250ms indicator B' },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Shared Primitives */}
        <section className="docs-section">
          <h2 className="docs-section-title">Shared primitives</h2>
          <div className="docs-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-12)' }}>
              <div>
                <Label htmlFor="prim-demo">Label (14px 500)</Label>
              </div>
              <div>
                <HelperText>HelperText (12px text-secondary)</HelperText>
              </div>
              <div>
                <ErrorText>ErrorText (12px danger + 16px warning icon)</ErrorText>
              </div>
              <div className="docs-row">
                <Spinner label="Loading" />
                <span style={{ fontSize: 'var(--ui-font-size-14)' }}>Spinner (16px)</span>
                <FocusRing>
                  <button
                    type="button"
                    style={{
                      padding: 'var(--ui-space-8) var(--ui-space-12)',
                      borderRadius: 'var(--radius-control)',
                      border: 'var(--ui-elevation-0-border)',
                      backgroundColor: 'var(--ui-bg-canvas)',
                      color: 'var(--ui-text-primary)',
                    }}
                  >
                    FocusRing target (Tab here)
                  </button>
                </FocusRing>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
