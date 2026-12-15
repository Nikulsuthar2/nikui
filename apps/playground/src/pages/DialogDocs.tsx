import React, { useState } from 'react';
import { Button, Dialog, Input, Select, Switch, type SheetSide } from '@vibe-ui/react';
import './ButtonDocs.css';

export function DialogDocs() {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetSide, setSheetSide] = useState<SheetSide>('right');
  const [role, setRole] = useState('member');
  const [deployAlerts, setDeployAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Dialog &amp; Sheet</h1>
            <p className="docs-subtitle">
              Modal overlays with focus trapping, trigger focus restoration, and Escape/backdrop dismissal.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Triggers</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Button variant="danger" onClick={() => setDeleteOpen(true)}>
                Delete workspace
              </Button>
              <Button variant="primary" onClick={() => setInviteOpen(true)}>
                Invite teammate
              </Button>
              {(['right', 'left', 'bottom', 'top'] as const).map((side) => (
                <Button
                  key={side}
                  variant="secondary"
                  onClick={() => {
                    setSheetSide(side);
                    setSheetOpen(true);
                  }}
                >
                  Sheet ({side})
                </Button>
              ))}
            </div>
          </div>
        </section>

        <Dialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          variant="dialog"
          size="sm"
          title="Delete workspace"
          description="This permanently removes Northstar Staging, 14 API keys, and all deployment history."
          footer={
            <>
              <Button variant="secondary" onClick={() => setDeleteOpen(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setDeleteOpen(false)}>
                Delete
              </Button>
            </>
          }
        />

        <Dialog
          open={inviteOpen}
          onOpenChange={setInviteOpen}
          variant="dialog"
          size="md"
          title="Invite teammate"
          description="Send a workspace invite with role-based permissions."
          footer={
            <>
              <Button variant="ghost" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setInviteOpen(false)}>
                Send invite
              </Button>
            </>
          }
        >
          <Input label="Work email" placeholder="teammate@company.com" />
          <Select
            label="Role"
            value={role}
            onChange={setRole}
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'member', label: 'Member' },
              { value: 'viewer', label: 'Viewer' },
            ]}
          />
        </Dialog>

        <Dialog
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          variant="sheet"
          side={sheetSide}
          size="md"
          title="Notification settings"
          description="Choose how deployment and mention alerts are delivered."
          footer={
            <>
              <Button variant="secondary" onClick={() => setSheetOpen(false)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => setSheetOpen(false)}>
                Save preferences
              </Button>
            </>
          }
        >
          <Switch
            label="Email me when a deploy fails"
            checked={deployAlerts}
            onChange={(e) => setDeployAlerts(e.target.checked)}
          />
          <Switch
            label="Send weekly summary"
            checked={weeklyDigest}
            onChange={(e) => setWeeklyDigest(e.target.checked)}
          />
        </Dialog>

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
                  <td><code className="docs-code">Tab</code> / <code className="docs-code">Shift+Tab</code></td>
                  <td>Focus is trapped inside the dialog or sheet while open.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Escape</code></td>
                  <td>Closes the overlay and restores focus to the trigger unless <code className="docs-code">dismissible</code> is false.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;dialog&quot;</code></td>
                  <td>Paired with <code className="docs-code">aria-modal=&quot;true&quot;</code> and <code className="docs-code">aria-labelledby</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">aria-label=&quot;Close&quot;</code></td>
                  <td>Applied to the top-right ghost close button.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not stack dialogs on top of other dialogs.</li>
              <li>Do not use a Dialog for brief non-blocking confirmations; use Toast instead.</li>
              <li>Do not use a blue primary button for destructive confirmations; use <code className="docs-code">danger</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
