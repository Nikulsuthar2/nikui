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

function CompactThumb() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--ui-font-size-14)',
        fontWeight: 'var(--ui-font-weight-semibold)',
        color: 'var(--ui-text-secondary)',
      }}
    >
      PR
    </div>
  );
}

const COMPACT_PROJECTS = [
  {
    title: 'Checkout redesign',
    description: 'Updated 2 hours ago • 4 open tasks',
  },
  {
    title: 'Q3 onboarding flow',
    description: 'Updated yesterday • 7 open tasks',
  },
  {
    title: 'Invoice automation',
    description: 'Updated 3 days ago • 2 open tasks',
  },
  {
    title: 'Team handbook and security checklist',
    description: 'Updated Nov 28 • 1 open task',
  },
];

export function CardDocs() {
  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Card</h1>
            <p className="docs-subtitle">
              Surface container with 1px border, no resting shadow, and default or compact density.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Default vs. Compact density</h2>
          <div className="docs-card-grid">
            <Card
              density="default"
              title="Checkout redesign (default)"
              description="Updated 2 hours ago"
              footer={
                <>
                  <Button variant="ghost" size="sm">View diff</Button>
                  <Button variant="primary" size="sm">Open PR</Button>
                </>
              }
            >
              24px padding, 16px section gap, 16px title.
            </Card>

            <Card
              density="compact"
              media={<CompactThumb />}
              title="Checkout redesign (compact)"
              description="Updated 2 hours ago • 4 open tasks"
            />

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
          <h2 className="docs-section-title">Compact grid (4 cols desktop, 2 cols tablet, 1 col mobile)</h2>
          <p className="docs-section-desc">
            Titles truncate to one line with ellipsis and expose the full string via the <code className="docs-code">title</code> attribute.
          </p>
          <div className="docs-compact-grid">
            {COMPACT_PROJECTS.map((project) => (
              <Card
                key={project.title}
                variant="interactive"
                density="compact"
                href={`#${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                title={project.title}
                description={project.description}
              />
            ))}
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Interactive cards (hover &amp; focus)</h2>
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
              <li>Do not mix compact and default cards inside the same grid.</li>
              <li>Do not put more than 3 metadata items on a compact card.</li>
              <li>Do not nest cards inside cards or add shadows at rest.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
