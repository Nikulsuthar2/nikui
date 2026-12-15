import React from 'react';
import { Button, toast } from '@vibe-ui/react';
import './ButtonDocs.css';

export function ToastDocs() {
  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Toast</h1>
            <p className="docs-subtitle">
              Floating notifications stacked up to 3 visible items with hover/focus timer pause.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Triggers</h2>
          <div className="docs-card">
            <div className="docs-row">
              <Button
                variant="primary"
                onClick={() => toast.success('Invoice sent to Acme Corp')}
              >
                Success toast
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast.info('Backup scheduled for 02:00 UTC', {
                    description: 'Snapshots are retained for 30 days.',
                  })
                }
              >
                Info toast
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  toast.error("Couldn't sync. Check your connection.", {
                    description: 'Changes remain saved locally until you reconnect.',
                  })
                }
              >
                Error toast
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast.info('Invoice #INV-2048 archived', {
                    action: {
                      label: 'Undo',
                      onClick: () => toast.success('Invoice #INV-2048 restored'),
                    },
                  })
                }
              >
                Toast with action
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast.info(
                    'Deployment v2.14.3 rolled out to prod-eu-west-2 with 14 schema migrations completed',
                    {
                      description:
                        'All 8 health checks passed across availability zones eu-west-2a and eu-west-2b without elevated latency.',
                    }
                  )
                }
              >
                Long wrapping toast
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  toast.success('Invoice sent to Acme Corp');
                  toast.info('Webhook delivered to billing-api');
                  toast.error("Couldn't sync. Check your connection.");
                  toast.info('Queued notification #4 (appears after dismiss)');
                }}
              >
                Stack 4 toasts (max 3 visible)
              </Button>
              <Button variant="ghost" onClick={() => toast.dismiss()}>
                Clear all
              </Button>
            </div>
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
                  <td><code className="docs-code">role=&quot;status&quot;</code></td>
                  <td>Used for <code className="docs-code">success</code> and <code className="docs-code">info</code> toasts (polite live region).</td>
                </tr>
                <tr>
                  <td><code className="docs-code">role=&quot;alert&quot;</code></td>
                  <td>Used for <code className="docs-code">error</code> toasts (assertive live region; never auto-dismisses).</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Hover</code> / <code className="docs-code">Focus</code></td>
                  <td>Pauses auto-dismissal while pointer or keyboard focus is inside a toast.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Toast for critical errors requiring a user decision; use Dialog instead.</li>
              <li>Do not stack more than 3 visible toasts at once.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
