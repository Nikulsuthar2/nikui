import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Pagination,
  Skeleton,
  Table,
  toast,
} from '@vibe-ui/react';
import './ButtonDocs.css';

interface InvoiceRow {
  id: string;
  customer: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  issued: string;
}

const INVOICES: InvoiceRow[] = [
  { id: 'INV-2048', customer: 'Acme Corp', amount: 1420.5, status: 'Paid', issued: 'Dec 12, 2026' },
  { id: 'INV-2047', customer: 'Northstar Labs', amount: 420.0, status: 'Paid', issued: 'Dec 08, 2026' },
  { id: 'INV-2046', customer: 'Linear Systems', amount: 890.0, status: 'Pending', issued: 'Dec 03, 2026' },
  { id: 'INV-2045', customer: 'Orbit Cloud', amount: 2150.0, status: 'Overdue', issued: 'Nov 21, 2026' },
];

export function ContentDataDocs() {
  const [page, setPage] = useState(3);
  const [selectedRows, setSelectedRows] = useState<string[]>(['INV-2048']);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Avatar, Alert, Skeleton, Pagination &amp; Table</h1>
            <p className="docs-subtitle">
              Content display, inline status banners, loading placeholders, and sortable multi-column tables.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Avatar &amp; AvatarGroup</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Avatar name="Maya Chen" size={24} />
              <Avatar name="Liam Patel" size={32} />
              <Avatar name="Sofia Morales" size={40} />
              <Avatar name="Noah Kim" size={32} shape="rounded" />
              <AvatarGroup
                max={3}
                items={[
                  { name: 'Maya Chen' },
                  { name: 'Liam Patel' },
                  { name: 'Sofia Morales' },
                  { name: 'Noah Kim' },
                  { name: 'Elena Vance' },
                ]}
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Alert / Banner</h2>
          <div className="docs-card">
            <Alert
              variant="info"
              title="Your trial ends in 3 days"
              description="Add a payment method to avoid interruption on eu-west-2."
              action={{ label: 'Update billing', onClick: () => toast.info('Opened billing') }}
            />
            <Alert
              variant="success"
              title="Deployment v2.14.3 completed"
              description="All 8 health checks passed."
            />
            <Alert
              variant="danger"
              title="Webhook delivery failing"
              description="4 consecutive 504 responses from billing-api."
              action={{ label: 'Inspect logs', onClick: () => toast.error('Viewing webhook logs') }}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Skeleton</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Skeleton variant="circle" width="32px" height="32px" />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-8)' }}>
                <Skeleton width="45%" height="14px" />
                <Skeleton width="75%" height="12px" />
              </div>
            </div>
            <Skeleton variant="rect" height="64px" />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Table (sortable + selectable)</h2>
          <Table
            selectable
            selectedIds={selectedRows}
            onSelectionChange={setSelectedRows}
            data={INVOICES}
            columns={[
              {
                key: 'id',
                header: 'Invoice',
                sortable: true,
                sortValue: (r) => r.id,
                render: (r) => <code className="docs-code">{r.id}</code>,
              },
              {
                key: 'customer',
                header: 'Customer',
                sortable: true,
                sortValue: (r) => r.customer,
                render: (r) => r.customer,
              },
              {
                key: 'amount',
                header: 'Amount',
                sortable: true,
                sortValue: (r) => r.amount,
                render: (r) => `$${r.amount.toFixed(2)}`,
              },
              {
                key: 'status',
                header: 'Status',
                render: (r) => (
                  <Badge
                    variant={
                      r.status === 'Paid'
                        ? 'success'
                        : r.status === 'Overdue'
                        ? 'danger'
                        : 'neutral'
                    }
                    dot
                  >
                    {r.status}
                  </Badge>
                ),
              },
              {
                key: 'issued',
                header: 'Issued',
                render: (r) => r.issued,
              },
            ]}
          />
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Pagination</h2>
          <div className="docs-card">
            <Pagination page={page} totalPages={6} onPageChange={setPage} />
          </div>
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
                  <td><code className="docs-code">aria-sort</code></td>
                  <td>Updated on sortable Table headers (<code className="docs-code">ascending</code>, <code className="docs-code">descending</code>, <code className="docs-code">none</code>).</td>
                </tr>
                <tr>
                  <td><code className="docs-code">aria-current=&quot;page&quot;</code></td>
                  <td>Applied to the active Pagination button with live <code className="docs-code">Page X of Y</code> status.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Table when a ListView fits; reserve Table for comparing 4+ fields across rows.</li>
              <li>Do not use Alert for temporary confirmations; use Toast instead.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
