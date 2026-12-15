import React, { useState } from 'react';
import { Tabs, type TabItem } from '@vibe-ui/react';
import './ButtonDocs.css';

const WORKSPACE_TABS: TabItem[] = [
  {
    value: 'overview',
    label: 'Overview',
    content: (
      <div>
        Workspace <strong>Northstar Production</strong> is running v2.14.3 across 3 regions with 99.94% uptime over the last 30 days.
      </div>
    ),
  },
  {
    value: 'members',
    label: 'Members',
    count: 14,
    content: (
      <div>
        14 active members across Engineering, Security, and Billing. 2 pending invitations expire on Friday.
      </div>
    ),
  },
  {
    value: 'billing',
    label: 'Billing',
    content: (
      <div>
        Current plan: Team ($420/month). Next invoice #INV-2049 generates on January 1, 2027.
      </div>
    ),
  },
  {
    value: 'audit',
    label: 'Audit log',
    disabled: true,
    content: <div>Restricted to Enterprise workspaces.</div>,
  },
];

export function TabsDocs() {
  const [chartRange, setChartRange] = useState('week');
  const [viewMode, setViewMode] = useState('list');

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Tabs</h1>
            <p className="docs-subtitle">
              WAI-ARIA tabbed interface supporting underline and segmented variants with token-driven sliding indicators.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Underline vs. Segmented</h2>
          <div className="docs-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-24)' }}>
              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  variant=&quot;underline&quot;
                </div>
                <Tabs items={WORKSPACE_TABS} defaultValue="overview" />
              </div>
              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  variant=&quot;segmented&quot;
                </div>
                <Tabs
                  variant="segmented"
                  value={chartRange}
                  onValueChange={setChartRange}
                  items={[
                    { value: 'day', label: 'Day', content: <span>Showing 24-hour request volume (14,280 requests).</span> },
                    { value: 'week', label: 'Week', content: <span>Showing 7-day request volume (98,410 requests).</span> },
                    { value: 'month', label: 'Month', content: <span>Showing 30-day request volume (412,900 requests).</span> },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Segmented configurations</h2>
          <div className="docs-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-16)' }}>
              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  2 segments — View switcher (md)
                </div>
                <Tabs
                  variant="segmented"
                  value={viewMode}
                  onValueChange={setViewMode}
                  items={[
                    { value: 'list', label: 'List' },
                    { value: 'grid', label: 'Grid' },
                  ]}
                />
              </div>

              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  3 segments — Chart toggle (lg)
                </div>
                <Tabs
                  variant="segmented"
                  size="lg"
                  defaultValue="week"
                  items={[
                    { value: 'day', label: 'Day' },
                    { value: 'week', label: 'Week' },
                    { value: 'month', label: 'Month' },
                  ]}
                />
              </div>

              <div>
                <div className="docs-state-label" style={{ marginBottom: 'var(--ui-space-8)' }}>
                  5 segments with disabled tab + fullWidth
                </div>
                <Tabs
                  variant="segmented"
                  fullWidth
                  defaultValue="all"
                  items={[
                    { value: 'all', label: 'All' },
                    { value: 'active', label: 'Active' },
                    { value: 'paused', label: 'Paused' },
                    { value: 'archived', label: 'Archived', disabled: true },
                    { value: 'failed', label: 'Failed' },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Vertical (underline)</h2>
          <div className="docs-card">
            <Tabs items={WORKSPACE_TABS} defaultValue="members" orientation="vertical" />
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
                  <td><code className="docs-code">ArrowLeft</code> / <code className="docs-code">ArrowRight</code></td>
                  <td>Moves and selects between enabled tabs (skipping disabled tabs).</td>
                </tr>
                <tr>
                  <td><code className="docs-code">ArrowUp</code> / <code className="docs-code">ArrowDown</code></td>
                  <td>Moves between enabled vertical tabs.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Home</code> / <code className="docs-code">End</code></td>
                  <td>Jumps to the first or last enabled tab.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Tab</code></td>
                  <td>Moves focus out of the tablist into the active <code className="docs-code">role=&quot;tabpanel&quot;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Tabs for top-level page navigation; use links instead.</li>
              <li>Do not use more than 5 segments in a segmented control; use a Select instead.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
