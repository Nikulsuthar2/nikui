import React from 'react';
import { Badge, Card } from '@vibe-ui/react';
import './ButtonDocs.css';

export function BadgeDocs() {
  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Badge</h1>
            <p className="docs-subtitle">
              Non-interactive capsule status and count labels. Always pill-shaped regardless of data-shape.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Variants (with and without dot)</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Badge variant="neutral">Pending review</Badge>
              <Badge variant="accent">Beta</Badge>
              <Badge variant="success">Active</Badge>
              <Badge variant="danger">Failed</Badge>
            </div>
            <div className="docs-row">
              <Badge variant="neutral" dot>Pending review</Badge>
              <Badge variant="accent" dot>Beta</Badge>
              <Badge variant="success" dot>Active</Badge>
              <Badge variant="danger" dot>Failed</Badge>
              <Badge variant="success" dot aria-label="Service operational" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">In Card header and Table row</h2>
          <div className="docs-card">
            <Card
              size="compact"
              title={
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--ui-space-8)' }}>
                  <span>Checkout redesign</span>
                  <Badge variant="accent">Beta</Badge>
                </span>
              }
              description="Updated 2 hours ago"
            >
              4 open tasks remaining.
            </Card>

            <table className="docs-table">
              <thead>
                <tr>
                  <th>Deployment</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>prod-eu-west-2</td>
                  <td><Badge variant="success" dot>Active</Badge></td>
                </tr>
                <tr>
                  <td>staging-us-east-1</td>
                  <td><Badge variant="neutral" dot>Pending review</Badge></td>
                </tr>
                <tr>
                  <td>worker-cron-03</td>
                  <td><Badge variant="danger" dot>Failed</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Never use a Badge as a clickable button; use Button instead.</li>
              <li>Do not put more than three words inside a Badge.</li>
              <li>Do not render a dot-only Badge without an <code className="docs-code">aria-label</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
