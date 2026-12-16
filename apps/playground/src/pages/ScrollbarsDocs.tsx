import React, { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  Dialog,
  ListItem,
  ListView,
  Table,
} from '@vibe-ui/react';
import './ButtonDocs.css';

const LONG_ITEMS = Array.from({ length: 18 }, (_, i) => ({
  id: `INV-${2048 - i}`,
  customer: i % 2 === 0 ? 'Acme Corp' : 'Northstar Labs',
  amount: `$${(420 + i * 85.5).toFixed(2)}`,
}));

const WIDE_TABLE_DATA = [
  { id: '1', service: 'checkout-web', region: 'eu-west-2', version: 'v2.14.3', p95: '42ms', uptime: '99.94%', owner: 'Maya Chen', status: 'Active' },
  { id: '2', service: 'billing-api', region: 'us-east-1', version: 'v2.11.0', p95: '68ms', uptime: '99.98%', owner: 'Liam Patel', status: 'Active' },
  { id: '3', service: 'webhook-worker', region: 'ap-south-1', version: 'v1.9.4', p95: '115ms', uptime: '99.82%', owner: 'Sofia Morales', status: 'Degraded' },
];

const LONG_CODE = `export const deployCommand = "nikui deploy --workspace=acme-prod --region=eu-west-2 --release=v2.14.3 --verify-health-checks --timeout=120s --notify-on-failure";
export const auditQuery = "SELECT invoice_id, customer_name, total_cents, status FROM billing_invoices WHERE status = 'paid' ORDER BY issued_at DESC LIMIT 50;";`;

export function ScrollbarsDocs() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Scrollbars &amp; Color Scheme</h1>
            <p className="docs-subtitle">
              System-matched thin scrollbars (10px with 3px transparent inset) driven by color-scheme and scrollbar tokens.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setDialogOpen(true)}>
            Open long Dialog
          </Button>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Scrolling list inside Card</h2>
          <Card title="Recent invoices (scrolls vertically)">
            <div style={{ maxHeight: '220px', overflowY: 'auto' }}>
              <ListView density="compact">
                {LONG_ITEMS.map((item) => (
                  <ListItem
                    key={item.id}
                    title={`${item.id} · ${item.customer}`}
                    meta={item.amount}
                    badge={<Badge variant="success">Paid</Badge>}
                  />
                ))}
              </ListView>
            </div>
          </Card>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Table with horizontal overflow</h2>
          <div style={{ maxWidth: '520px' }}>
            <Table
              data={WIDE_TABLE_DATA}
              columns={[
                { key: 'service', header: 'Service', render: (r) => r.service },
                { key: 'region', header: 'Region', render: (r) => r.region },
                { key: 'version', header: 'Version', render: (r) => r.version },
                { key: 'p95', header: 'p95 Latency', render: (r) => r.p95 },
                { key: 'uptime', header: '30d Uptime', render: (r) => r.uptime },
                { key: 'owner', header: 'Owner', render: (r) => r.owner },
                { key: 'status', header: 'Status', render: (r) => r.status },
              ]}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Code block with horizontal overflow</h2>
          <CodeBlock code={LONG_CODE} showLineNumbers />
        </section>

        <Dialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          title="Overscroll containment test"
          description="Scrolling inside this Dialog uses overscroll-behavior: contain so the page behind does not scroll."
          footer={
            <Button variant="primary" onClick={() => setDialogOpen(false)}>
              Close
            </Button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-12)' }}>
            {LONG_ITEMS.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: 'var(--ui-space-12)',
                  border: 'var(--ui-elevation-0-border)',
                  borderRadius: 'var(--radius-control)',
                }}
              >
                <strong>{item.id}</strong> — {item.customer} ({item.amount})
              </div>
            ))}
          </div>
        </Dialog>

        <section className="docs-section">
          <h2 className="docs-section-title">Contrast &amp; Browser Notes</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Light mode thumb (<code className="docs-code">rgba(0,0,0,0.18)</code> on <code className="docs-code">#FFFFFF</code>): 1.53:1 at rest, 2.25:1 on hover.</li>
              <li>Dark mode thumb (<code className="docs-code">rgba(255,255,255,0.22)</code> on <code className="docs-code">#000000</code>): 1.74:1 at rest, 3.15:1 on hover.</li>
              <li>Wrapped in <code className="docs-code">@media (pointer: fine)</code> so touch devices keep native overlay scrollbars.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
