import React, { useState } from 'react';
import {
  BottomNav,
  Button,
  Drawer,
  NavRail,
  SideNav,
  TopBar,
  type NavItem,
  type NavSection,
} from '@vibe-ui/react';
import './ButtonDocs.css';

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function InboxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 4h16l2 10v6H2v-6L4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 14h6l2 3h4l2-3h6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 11a3 3 0 1 0 0-6M21.5 19.5a5 5 0 0 0-4-4.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const BOTTOM_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: <HomeIcon />, href: '/dashboard' },
  { label: 'Projects', icon: <FolderIcon />, href: '/projects' },
  { label: 'Inbox', icon: <InboxIcon />, href: '/inbox', badge: 3 },
  { label: 'Team', icon: <UsersIcon />, href: '/team' },
  { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
];

const SECTIONS: NavSection[] = [
  {
    title: 'Workspace',
    items: [
      { label: 'Projects', icon: <FolderIcon />, href: '/projects' },
      { label: 'Inbox', icon: <InboxIcon />, href: '/inbox', badge: 3 },
    ],
  },
  {
    title: 'Organization',
    items: [
      { label: 'Team', icon: <UsersIcon />, href: '/team' },
      { label: 'Billing', icon: <HomeIcon />, href: '/billing' },
    ],
  },
  {
    title: 'Account',
    items: [{ label: 'Settings', icon: <SettingsIcon />, href: '/settings' }],
  },
];

export function NavigationDocs() {
  const [activeHref, setActiveHref] = useState('/projects');
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Navigation</h1>
            <p className="docs-subtitle">
              TopBar, BottomNav, NavRail, SideNav, and Drawer composed from Button, Badge, and Sheet.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setDrawerOpen(true)}>
            Open Drawer
          </Button>
        </header>

        {/* 375px Mobile Preview */}
        <section className="docs-section">
          <h2 className="docs-section-title">Mobile shell (375px — TopBar + BottomNav)</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden', maxWidth: '375px' }}>
            <TopBar
              title="Acme Workspace"
              sticky={false}
              primaryAction={{ label: 'New', onClick: () => {} }}
            />
            <div style={{ padding: 'var(--ui-space-16)', minHeight: '120px' }}>
              Active route: <code className="docs-code">{activeHref}</code>
            </div>
            <BottomNav
              items={BOTTOM_ITEMS}
              activeHref={activeHref}
              onNavigate={setActiveHref}
            />
          </div>
        </section>

        {/* 820px Tablet Preview */}
        <section className="docs-section">
          <h2 className="docs-section-title">Tablet shell (820px — TopBar + NavRail)</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden', maxWidth: '820px' }}>
            <TopBar
              title="Acme Workspace"
              sticky={false}
              primaryAction={{ label: 'New project', onClick: () => {} }}
            />
            <div style={{ display: 'flex', minHeight: '280px' }}>
              <NavRail
                items={BOTTOM_ITEMS}
                activeHref={activeHref}
                onNavigate={setActiveHref}
              />
              <div style={{ padding: 'var(--ui-space-24)', flex: 1 }}>
                Collapsed 72px NavRail with icon + 11px label and hover tooltip.
              </div>
            </div>
          </div>
        </section>

        {/* 1280px Desktop Preview */}
        <section className="docs-section">
          <h2 className="docs-section-title">Desktop shell (1280px — TopBar + SideNav)</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden' }}>
            <TopBar
              title="Acme Workspace"
              sticky={false}
              primaryAction={{ label: 'New project', onClick: () => {} }}
            />
            <div style={{ display: 'flex', minHeight: '340px' }}>
              <SideNav
                sections={SECTIONS}
                activeHref={activeHref}
                onNavigate={setActiveHref}
              />
              <div style={{ padding: 'var(--ui-space-32)', flex: 1 }}>
                Expanded 248px SideNav with 3 sections and 2px accent indicator bar.
              </div>
            </div>
          </div>
        </section>

        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Acme Workspace">
          <SideNav
            sections={SECTIONS}
            activeHref={activeHref}
            onNavigate={(href) => {
              setActiveHref(href);
              setDrawerOpen(false);
            }}
          />
        </Drawer>

        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Attribute / Input</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">&lt;nav aria-label&gt;</code></td>
                  <td>Wraps TopBar/SideNav/BottomNav landmarks as native links (never <code className="docs-code">role=&quot;tablist&quot;</code>).</td>
                </tr>
                <tr>
                  <td><code className="docs-code">aria-current=&quot;page&quot;</code></td>
                  <td>Applied to the active navigation link.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Escape</code> (Drawer)</td>
                  <td>Closes the Drawer and returns focus to the menu trigger button.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not show BottomNav and SideNav simultaneously.</li>
              <li>Do not put more than 5 items in BottomNav or hide labels when active.</li>
              <li>Do not use Tabs for top-level app navigation.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
