import React from 'react';
import {
  Button,
  Card,
  ContextMenu,
  DropdownMenu,
  Popover,
  Tooltip,
  toast,
} from '@vibe-ui/react';
import './ButtonDocs.css';

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7.5V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5.25" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function OverlaysDocs() {
  const menuItems = [
    { label: 'Duplicate project', onSelect: () => toast.info('Project duplicated') },
    { label: 'Export JSON', onSelect: () => toast.success('Exported JSON') },
    {
      label: 'Archive project',
      danger: true,
      dividerBefore: true,
      onSelect: () => toast.error('Archive requires confirmation'),
    },
  ];

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Tooltip, Popover &amp; Menus</h1>
            <p className="docs-subtitle">
              Floating Level 1 surfaces with keyboard navigation, Escape dismissal, and trigger focus restoration.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Tooltip, Popover &amp; DropdownMenu</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Tooltip content="View API rate limits (300ms delay)">
                <Button
                  variant="secondary"
                  leadingIcon={<InfoIcon />}
                  aria-label="API rate limit info"
                />
              </Tooltip>

              <Popover
                trigger={<Button variant="secondary">Open Popover</Button>}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-8)' }}>
                  <strong>Invoice #INV-2048</strong>
                  <span style={{ color: 'var(--ui-text-secondary)' }}>
                    Paid $1,420.50 on Dec 12, 2026 via Visa 4242.
                  </span>
                </div>
              </Popover>

              <DropdownMenu
                trigger={<Button variant="primary">Project actions</Button>}
                items={menuItems}
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">ContextMenu (right-click or Shift+F10)</h2>
          <ContextMenu items={menuItems}>
            <Card
              title="Checkout redesign"
              description="Right-click anywhere on this card or focus and press Shift+F10."
            >
              4 open tasks • Owner: Maya Chen
            </Card>
          </ContextMenu>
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
                  <td><code className="docs-code">Hover</code> / <code className="docs-code">Focus</code></td>
                  <td>Tooltip appears after 300ms and links via <code className="docs-code">aria-describedby</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">ArrowUp</code> / <code className="docs-code">ArrowDown</code></td>
                  <td>Moves focus between <code className="docs-code">menuitem</code> items in DropdownMenu and ContextMenu.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Shift+F10</code></td>
                  <td>Opens ContextMenu from keyboard focus.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Escape</code></td>
                  <td>Closes Tooltip, Popover, or Menu and restores focus to the trigger.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not put interactive buttons inside a Tooltip; use a Popover instead.</li>
              <li>Do not use a Popover for complex multi-field forms; use Dialog or Sheet.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
