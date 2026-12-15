import React, { useRef, useState } from 'react';
import { Badge, Button, Card, DetailList, ListItem, ListView } from '@vibe-ui/react';
import './ButtonDocs.css';

function FolderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="3" cy="8" r="1.25" fill="currentColor" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <circle cx="13" cy="8" r="1.25" fill="currentColor" />
    </svg>
  );
}

const PROJECTS = [
  { id: '1', title: 'Checkout redesign', desc: 'Stripe Elements v3 migration', meta: 'Updated 2h ago', badge: <Badge variant="success">Active</Badge> },
  { id: '2', title: 'Q3 onboarding flow', desc: 'Guided workspace setup steps', meta: 'Updated 5h ago', badge: <Badge variant="neutral">Pending review</Badge> },
  { id: '3', title: 'Billing webhooks', desc: 'Retry queue and idempotency keys', meta: 'Updated yesterday', badge: <Badge variant="danger">Failed</Badge> },
  { id: '4', title: 'Edge cache layer', desc: 'Regional KV invalidation', meta: 'Updated 2d ago', badge: <Badge variant="accent">Beta</Badge> },
  { id: '5', title: 'Audit export API', desc: 'CSV & JSON streaming endpoint', meta: 'Updated 4d ago', badge: <Badge variant="success">Active</Badge> },
  { id: '6', title: 'SSO SAML connector', desc: 'Okta & Azure AD metadata sync', meta: 'Updated 1w ago', badge: <Badge variant="neutral">Pending review</Badge> },
];

const INVOICES = [
  { id: 'INV-2048', text: 'INV-2048 · Acme Corp · $1,420.50 · Paid', status: 'Active' as const },
  { id: 'INV-2047', text: 'INV-2047 · Northstar Labs · $420.00 · Paid', status: 'Active' as const },
  { id: 'INV-2046', text: 'INV-2046 · Linear Systems · $890.00 · Pending', status: 'Pending review' as const },
  { id: 'INV-2045', text: 'INV-2045 · Orbit Cloud · $2,150.00 · Overdue', status: 'Failed' as const },
];

const SELECTABLE_ITEMS = [
  { id: 'a', title: 'Maya Chen', desc: 'Staff Engineer • maya.chen@acme.io' },
  { id: 'b', title: 'Liam Patel', desc: 'Product Designer • liam.patel@acme.io' },
  { id: 'c', title: 'Sofia Morales', desc: 'Security Lead • sofia.morales@acme.io' },
  { id: 'd', title: 'Noah Kim', desc: 'Backend Engineer • noah.kim@acme.io' },
];

export function ListViewDocs() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['a', 'b', 'c']);
  const lastIndexRef = useRef<number | null>(null);

  const handleSelect = (idx: number, id: string, checked: boolean, shiftKey: boolean) => {
    if (shiftKey && lastIndexRef.current !== null) {
      const start = Math.min(lastIndexRef.current, idx);
      const end = Math.max(lastIndexRef.current, idx);
      const rangeIds = SELECTABLE_ITEMS.slice(start, end + 1).map((item) => item.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...rangeIds])));
    } else {
      setSelectedIds((prev) =>
        checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
      );
    }
    lastIndexRef.current = idx;
  };

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">ListView, ListItem &amp; DetailList</h1>
            <p className="docs-subtitle">
              Structured row lists with single-line dividers, hover actions, Shift-click range selection, and detail key-value grids.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Projects (6 items, default density)</h2>
          <ListView
            header={<span>Project</span>}
            footer={<Button variant="ghost" size="sm">Load more</Button>}
          >
            {PROJECTS.map((p) => (
              <ListItem
                key={p.id}
                href={`#${p.id}`}
                leading={<FolderIcon />}
                title={p.title}
                description={p.desc}
                meta={p.meta}
                badge={p.badge}
                actions={
                  <Button
                    variant="ghost"
                    size="sm"
                    leadingIcon={<MoreIcon />}
                    aria-label={`Actions for ${p.title}`}
                  />
                }
                chevron
              />
            ))}
          </ListView>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Invoices (compact density)</h2>
          <ListView density="compact" header={<span>Recent invoices</span>}>
            {INVOICES.map((inv) => (
              <ListItem
                key={inv.id}
                title={inv.text}
                badge={
                  <Badge
                    variant={
                      inv.status === 'Active'
                        ? 'success'
                        : inv.status === 'Failed'
                        ? 'danger'
                        : 'neutral'
                    }
                  >
                    {inv.status === 'Active' ? 'Paid' : inv.status}
                  </Badge>
                }
                chevron
                href={`#${inv.id}`}
              />
            ))}
          </ListView>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Selectable list (Shift-click range select)</h2>
          <ListView
            selectable
            selectedCount={selectedIds.length}
            bulkActions={
              <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])}>
                Clear selection
              </Button>
            }
          >
            {SELECTABLE_ITEMS.map((item, idx) => (
              <ListItem
                key={item.id}
                selectable
                selected={selectedIds.includes(item.id)}
                onSelectChange={(checked, shiftKey) =>
                  handleSelect(idx, item.id, checked, shiftKey)
                }
                title={item.title}
                description={item.desc}
              />
            ))}
          </ListView>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">DetailList (Invoice #INV-2048)</h2>
          <Card>
            <DetailList
              columns={2}
              items={[
                { label: 'Invoice number', value: 'INV-2048' },
                { label: 'Customer', value: 'Acme Corp' },
                { label: 'Amount', value: '$1,420.50' },
                { label: 'Status', value: <Badge variant="success">Paid</Badge> },
                { label: 'Issued', value: 'Dec 12, 2026' },
                { label: 'Payment method', value: 'Visa ending in 4242' },
              ]}
            />
          </Card>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Input / Attribute</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">&lt;ul&gt;</code> / <code className="docs-code">&lt;li&gt;</code></td>
                  <td>Used for standard lists; navigable rows render as <code className="docs-code">&lt;a&gt;</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;listbox&quot;</code></td>
                  <td>Applied when <code className="docs-code">selectable</code> is true with <code className="docs-code">aria-selected</code> on rows.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Shift+Click</code></td>
                  <td>Selects a contiguous range of rows in selectable mode.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use ListView when comparing 4+ columns of numeric data; use a Table instead.</li>
              <li>Do not place more than 3 trailing items on a row.</li>
              <li>Do not use zebra striping on rows.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
