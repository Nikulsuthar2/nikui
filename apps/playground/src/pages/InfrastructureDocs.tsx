import React, { useState } from 'react';
import {
  AspectRatio,
  Button,
  Card,
  Container,
  FocusScope,
  Portal,
  Section,
  Tabs,
  VisuallyHidden,
  useTheme,
} from '@vibe-ui/react';
import type { ShapePreset } from '@vibe-ui/theme';
import './ButtonDocs.css';

export function InfrastructureDocs() {
  const { shape, setShape, mode, setMode } = useTheme();
  const [trapOpen, setTrapOpen] = useState(false);

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Infrastructure</h1>
            <p className="docs-subtitle">
              ThemeProvider (useTheme), Container, Section, AspectRatio, VisuallyHidden, Portal, and FocusScope.
            </p>
          </div>
        </header>

        <Section
          title="ThemeProvider & useTheme()"
          description="Controls data-shape and data-theme on documentElement from one place."
        >
          <Card>
            <div className="docs-row">
              <Tabs
                variant="segmented"
                value={shape}
                onValueChange={(v) => setShape(v as ShapePreset)}
                items={[
                  { value: 'capsule', label: 'Capsule' },
                  { value: 'rounded', label: 'Rounded' },
                  { value: 'square', label: 'Square' },
                  { value: 'sharp', label: 'Sharp' },
                ]}
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
              >
                Mode: {mode}
              </Button>
            </div>
          </Card>
        </Section>

        <Section
          title="Container"
          description="Centered wrapper with AppShell gutters (16 / 24 / 32px) and max-width presets."
        >
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-8)' }}>
              {(['narrow', 'form', 'page', 'full'] as const).map((w) => (
                <Container key={w} maxWidth={w}>
                  <div
                    style={{
                      padding: 'var(--ui-space-8) var(--ui-space-12)',
                      border: 'var(--ui-elevation-0-border)',
                      borderRadius: 'var(--radius-control)',
                      backgroundColor: 'var(--ui-bg-canvas)',
                    }}
                  >
                    maxWidth=&quot;{w}&quot;
                  </div>
                </Container>
              ))}
            </div>
          </Card>
        </Section>

        <Section
          title="AspectRatio"
          description="Locks media to 1:1, 4:3, 16:9, or 3:2 using CSS aspect-ratio."
        >
          <div className="docs-card-grid">
            {(['1:1', '4:3', '16:9', '3:2'] as const).map((ratio) => (
              <Card key={ratio} density="compact" title={`Ratio ${ratio}`}>
                <AspectRatio ratio={ratio}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'var(--ui-bg-canvas)',
                      border: 'var(--ui-elevation-0-border)',
                      borderRadius: 'var(--radius-control)',
                      color: 'var(--ui-text-secondary)',
                      fontSize: 'var(--ui-font-size-13)',
                    }}
                  >
                    {ratio}
                  </div>
                </AspectRatio>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          title="VisuallyHidden, Portal & FocusScope"
          description="Shared accessibility and overlay primitives used by Dialog, Sheet, Popover, DropdownMenu, Toast, and Tooltip."
        >
          <Card>
            <div className="docs-row">
              <Button variant="secondary" onClick={() => setTrapOpen((v) => !v)}>
                {trapOpen ? 'Close FocusScope demo' : 'Open FocusScope + Portal demo'}
              </Button>
              <span>
                VisuallyHidden test: <VisuallyHidden>(opens in new tab)</VisuallyHidden>
                <code className="docs-code">VisuallyHidden</code> renders in the accessibility tree only.
              </span>
            </div>
            {trapOpen && (
              <Portal>
                <FocusScope active={trapOpen} trap restoreFocus>
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="FocusScope demo"
                    style={{
                      position: 'fixed',
                      bottom: 'var(--ui-space-24)',
                      left: 'var(--ui-space-24)',
                      zIndex: 250,
                      padding: 'var(--ui-space-16)',
                      backgroundColor: 'var(--ui-bg-canvas)',
                      border: 'var(--ui-elevation-2-border)',
                      boxShadow: 'var(--ui-elevation-2-shadow)',
                      borderRadius: 'var(--radius-container)',
                      display: 'flex',
                      gap: 'var(--ui-space-8)',
                      alignItems: 'center',
                    }}
                  >
                    <span>Focus trapped inside Portal</span>
                    <Button variant="primary" size="sm" onClick={() => setTrapOpen(false)}>
                      Close
                    </Button>
                  </div>
                </FocusScope>
              </Portal>
            )}
          </Card>
        </Section>

        <Section title="Keyboard and ARIA behavior">
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Primitive</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">FocusScope</code></td>
                  <td>Traps <code className="docs-code">Tab</code> / <code className="docs-code">Shift+Tab</code> inside active overlays and restores focus on close.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Portal</code></td>
                  <td>Renders floating overlays at <code className="docs-code">document.body</code> to prevent clipping.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">VisuallyHidden</code></td>
                  <td>Keeps descriptive labels accessible to screen readers without visual clutter.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="When not to use this">
          <Card>
            <ul className="docs-note-list">
              <li>Do not nest Container inside AppShell templates that already apply page gutters and max width.</li>
              <li>Do not duplicate createPortal or focus-trap logic inside new components; use Portal and FocusScope.</li>
            </ul>
          </Card>
        </Section>
      </div>
    </div>
  );
}
