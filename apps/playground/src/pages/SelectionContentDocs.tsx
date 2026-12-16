import React, { useState } from 'react';
import {
  Carousel,
  CheckboxCard,
  CodeBlock,
  Link,
  MediaImage,
  Prose,
  RadioCard,
  Rating,
  StatusIndicator,
} from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

const SAMPLE_CODE = `import { Button, Input } from '@vibe-ui/react';

export function InviteForm() {
  return <Button variant="primary">Send invite</Button>;
}`;

export function SelectionContentDocs() {
  const [plan, setPlan] = useState('team');
  const [addons, setAddons] = useState<string[]>(['sso']);
  const [rating, setRating] = useState(4);

  const toggleAddon = (val: string, checked: boolean) => {
    setAddons((prev) =>
      checked ? [...prev, val] : prev.filter((item) => item !== val)
    );
  };

  return (
    <div className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Selection Cards, Media, Prose &amp; Carousel</h1>
            <p className="docs-subtitle">
              RadioCard, CheckboxCard, Rating, Link, StatusIndicator, CodeBlock, MediaImage, Prose, and Carousel.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">RadioCard (Plan Picker)</h2>
          <div className="docs-card-grid" role="radiogroup" aria-label="Billing plan">
            <RadioCard
              name="plan"
              value="starter"
              title="Starter"
              description="Up to 5 team members and 3 active projects."
              price="$120 / mo"
              checked={plan === 'starter'}
              onChange={() => setPlan('starter')}
            />
            <RadioCard
              name="plan"
              value="team"
              title="Team"
              badge="Popular"
              description="Unlimited projects, SSO, and priority webhook retries."
              price="$420 / mo"
              checked={plan === 'team'}
              onChange={() => setPlan('team')}
            />
            <RadioCard
              name="plan"
              value="enterprise"
              title="Enterprise"
              description="Dedicated VPC, SAML, and custom SLA."
              price="Custom"
              checked={plan === 'enterprise'}
              onChange={() => setPlan('enterprise')}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">CheckboxCard</h2>
          <div className="docs-card-grid">
            <CheckboxCard
              value="sso"
              title="SAML Single Sign-On"
              description="Okta and Azure AD directory sync."
              price="+$80 / mo"
              checked={addons.includes('sso')}
              onChange={(c) => toggleAddon('sso', c)}
            />
            <CheckboxCard
              value="audit"
              title="90-day Audit Export"
              description="Hourly JSONL snapshots to S3."
              price="+$40 / mo"
              checked={addons.includes('audit')}
              onChange={(c) => toggleAddon('audit', c)}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Rating, Link &amp; StatusIndicator</h2>
          <div className="docs-card">
            <div className="docs-row" style={{ gap: 'var(--ui-space-24)' }}>
              <Rating
                label="Release quality"
                value={rating}
                onChange={setRating}
                showValue
              />
              <Rating value={4.5} readOnly showValue reviewCount={128} />
            </div>
            <div className="docs-row" style={{ gap: 'var(--ui-space-24)' }}>
              <Link href="#docs">Internal documentation</Link>
              <Link href="https://example.com" external>
                API reference
              </Link>
              <StatusIndicator variant="online" label="eu-west-2 online" />
              <StatusIndicator variant="syncing" label="Syncing webhooks" />
              <StatusIndicator variant="offline" label="Standby" />
              <StatusIndicator variant="error" label="Degraded" />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">CodeBlock &amp; MediaImage</h2>
          <div className="docs-card">
            <CodeBlock code={SAMPLE_CODE} showLineNumbers />
            <div className="docs-card-grid">
              <MediaImage
                src="invalid-preview.png"
                alt="Checkout redesign deployment preview"
                ratio="16:9"
              />
              <MediaImage
                src="invalid-thumb.png"
                alt="Invoice INV-2048 PDF thumbnail"
                ratio="4:3"
                radius="control"
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Prose &amp; Carousel (autoplay off by default)</h2>
          <div className="docs-card">
            <Prose>
              <h2>Release v2.14.3 Architecture</h2>
              <p>
                Every interactive control shares <code>--radius-control</code> and the 3px <code>focus-ring</code> halo.
              </p>
              <blockquote>
                Calm, monochrome interfaces keep engineering workflows focused on data.
              </blockquote>
            </Prose>
            <Carousel
              slides={[
                <div key="1">
                  <strong>Slide 1 — Checkout redesign</strong>
                  <p>4 open tasks remaining before Friday release freeze.</p>
                </div>,
                <div key="2">
                  <strong>Slide 2 — Q3 onboarding flow</strong>
                  <p>7 open tasks • 14% faster workspace setup.</p>
                </div>,
                <div key="3">
                  <strong>Slide 3 — Invoice #INV-2048</strong>
                  <p>Paid $1,420.50 on Dec 12, 2026.</p>
                </div>,
              ]}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Keyboard and ARIA behavior</h2>
          <div className="docs-card" style={{ padding: 0 }}>
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Control / Key</th>
                  <th>Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="docs-code">Rating</code> (<code className="docs-code">ArrowLeft/Right</code>)</td>
                  <td>Adjusts rating in interactive <code className="docs-code">radiogroup</code>; read-only uses <code className="docs-code">role=&quot;img&quot;</code>.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Carousel</code> (<code className="docs-code">ArrowLeft/Right</code>)</td>
                  <td>Moves between slides; autoplay is off by default and stops under reduced motion.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Link</code> (external)</td>
                  <td>Includes <code className="docs-code">rel=&quot;noopener noreferrer&quot;</code> and <code className="docs-code">(opens in new tab)</code> visually hidden text.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not enable Carousel autoplay by default.</li>
              <li>Do not omit <code className="docs-code">alt</code> on MediaImage; use <code className="docs-code">alt=&quot;&quot;</code> for decorative media.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
