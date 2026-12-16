import React, { useState } from 'react';
import {
  Banner,
  BottomActionSheet,
  Button,
  CommandSearchResults,
  EmptyState,
  HoverCard,
  Link,
  ListView,
  Menubar,
  Pagination,
  UploadProgressRow,
  toast,
} from '@vibe-ui/react';
import './ButtonDocs.css';

function FolderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Phase12Docs() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [compactPage, setCompactPage] = useState(3);
  const [cursorLoading, setCursorLoading] = useState(false);

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">HoverCard, Menubar, ActionSheet &amp; Feedback</h1>
            <p className="docs-subtitle">
              Phase 12 overlays and feedback: HoverCard, Menubar, BottomActionSheet, Pagination variants, Banner, EmptyState variants, UploadProgressRow, and CommandSearchResults.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Banner with dismiss</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden' }}>
            {bannerVisible ? (
              <Banner
                variant="info"
                action={{ label: 'Update billing', onClick: () => toast.info('Opening billing') }}
                onDismiss={() => setBannerVisible(false)}
              >
                Your Team plan trial ends in 3 days.
              </Banner>
            ) : (
              <div style={{ padding: 'var(--ui-space-16)' }}>
                <Button variant="secondary" size="sm" onClick={() => setBannerVisible(true)}>
                  Restore banner
                </Button>
              </div>
            )}
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">HoverCard &amp; BottomActionSheet</h2>
          <div className="docs-card">
            <div className="docs-row" style={{ gap: 'var(--ui-space-24)' }}>
              <HoverCard
                trigger={<Link href="#maya">Maya Chen (@mchen)</Link>}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-4)' }}>
                  <strong>Maya Chen</strong>
                  <span style={{ color: 'var(--ui-text-secondary)' }}>
                    Staff Engineer • Checkout redesign owner
                  </span>
                  <span style={{ fontSize: 'var(--ui-font-size-12)', color: 'var(--ui-text-secondary)' }}>
                    4 open tasks • eu-west-2
                  </span>
                </div>
              </HoverCard>

              <Button variant="secondary" onClick={() => setSheetOpen(true)}>
                Open BottomActionSheet
              </Button>
            </div>
          </div>

          <BottomActionSheet
            open={sheetOpen}
            onOpenChange={setSheetOpen}
            title="Project actions"
            actions={[
              { label: 'Duplicate project', onSelect: () => toast.info('Duplicated') },
              { label: 'Export JSON', onSelect: () => toast.success('Exported') },
              { label: 'Delete project', danger: true, onSelect: () => toast.error('Delete canceled') },
            ]}
          />
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Menubar (1200px+ desktop)</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden' }}>
            <Menubar
              menus={[
                {
                  label: 'File',
                  items: [
                    { label: 'New project', onSelect: () => toast.info('New project') },
                    { label: 'Export CSV', onSelect: () => toast.success('Exported CSV') },
                  ],
                },
                {
                  label: 'Edit',
                  items: [
                    { label: 'Rename workspace', onSelect: () => toast.info('Rename') },
                    { label: 'Delete workspace', danger: true, dividerBefore: true, onSelect: () => toast.error('Blocked') },
                  ],
                },
                {
                  label: 'View',
                  items: [
                    { label: 'List view', onSelect: () => toast.info('List') },
                    { label: 'Grid view', onSelect: () => toast.info('Grid') },
                  ],
                },
              ]}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Pagination variants (compact &amp; cursor)</h2>
          <div className="docs-card">
            <div className="docs-row" style={{ justifyContent: 'space-between' }}>
              <Pagination
                variant="compact"
                page={compactPage}
                totalPages={12}
                onPageChange={setCompactPage}
              />
              <Pagination
                variant="cursor"
                page={1}
                totalPages={5}
                loading={cursorLoading}
                onPageChange={() => {}}
                onLoadMore={() => {
                  setCursorLoading(true);
                  window.setTimeout(() => setCursorLoading(false), 800);
                }}
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">UploadProgressRow &amp; CommandSearchResults</h2>
          <div className="docs-card">
            <ListView>
              <UploadProgressRow
                fileName="invoice-INV-2048.pdf"
                sizeLabel="248 KB"
                progress={68}
                onCancel={() => toast.info('Upload canceled')}
              />
              <UploadProgressRow
                fileName="billing-export.csv"
                sizeLabel="1.4 MB"
                progress={0}
                errorText="Connection lost during upload."
                onRetry={() => toast.success('Retrying upload')}
              />
            </ListView>

            <CommandSearchResults
              groups={[
                {
                  title: 'Projects',
                  items: [
                    {
                      id: 'p1',
                      leading: <FolderIcon />,
                      title: 'Checkout redesign',
                      description: '4 open tasks • Updated 2h ago',
                      shortcut: 'G P',
                      onSelect: () => toast.info('Opened Checkout redesign'),
                    },
                  ],
                },
              ]}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">EmptyState variants</h2>
          <div className="docs-card-grid">
            <EmptyState variant="no-results" query="INV-9999" />
            <EmptyState variant="error" />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Control</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">HoverCard</code></td>
                  <td>Opens on hover or focus after 500ms; closes on blur, Escape, or pointer leave.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Menubar</code></td>
                  <td><code className="docs-code">ArrowLeft/Right</code> switches menus; <code className="docs-code">role=&quot;menubar&quot;</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Banner</code></td>
                  <td>Dismiss button exposes <code className="docs-code">aria-label=&quot;Dismiss banner&quot;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not stack more than one Banner at the top of a page.</li>
              <li>Do not include more than one destructive action inside BottomActionSheet.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
