import React from 'react';
import { Badge, Button, Card } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

function MediaPreview() {
  return (
    <div
      style={{
        height: '112px',
        padding: 'var(--ui-space-16)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: 'var(--ui-bg-canvas)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 'var(--ui-font-size-12)', color: 'var(--ui-text-secondary)' }}>
          prod-eu-west-2
        </span>
        <Badge variant="success">Active</Badge>
      </div>
      <div style={{ fontSize: 'var(--ui-font-size-20)', fontWeight: 'var(--ui-font-weight-semibold)' }}>
        99.94% uptime
      </div>
    </div>
  );
}

export function CardDocs() {
  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Card</h1>
            <p className="docs-subtitle">
              Surface container with 1px border, no resting shadow, and nested radius rules.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Variants and sizes</h2>
          <div className="docs-card-grid">
            <Card
              title="Checkout redesign"
              description="Updated 2 hours ago"
              footer={
                <>
                  <Button variant="ghost" size="sm">View diff</Button>
                  <Button variant="primary" size="sm">Open PR</Button>
                </>
              }
            >
              4 open tasks remaining before release freeze on Friday.
            </Card>

            <Card
              size="compact"
              title="Checkout redesign (compact)"
              description="Updated 2 hours ago"
            >
              4 open tasks • 16px compact padding.
            </Card>

            <Card
              title="Payment gateway"
              description="Updated 18 minutes ago"
              media={<MediaPreview />}
              footer={
                <>
                  <Button variant="secondary" size="sm">Logs</Button>
                  <Button variant="primary" size="sm">Inspect</Button>
                </>
              }
            >
              Nested media container uses a radius 4px smaller than the card.
            </Card>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Interactive cards (row)</h2>
          <p className="docs-section-desc">
            Interactive cards render as a single focusable link or button with hover border darkening and the 3px focus halo.
          </p>
          <div className="docs-card-grid">
            <Card
              variant="interactive"
              href="#checkout-redesign"
              title="Checkout redesign"
              description="Updated 2 hours ago"
            >
              4 open tasks • Clickable link card.
            </Card>
            <Card
              variant="interactive"
              forcedState="hover"
              title="Billing webhooks"
              description="Updated 5 hours ago"
            >
              Hover state (border darkens to text-secondary).
            </Card>
            <Card
              variant="interactive"
              forcedState="focus-visible"
              title="Audit export"
              description="Updated yesterday"
            >
              Focus-visible state (3px focus-ring).
            </Card>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not nest cards inside cards.</li>
              <li>Do not add drop shadows to resting cards; reserve shadows for floating layers.</li>
              <li>Do not place multiple clickable links inside an interactive card.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
