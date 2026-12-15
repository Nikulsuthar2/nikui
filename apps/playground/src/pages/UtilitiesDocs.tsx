import React, { useState } from 'react';
import {
  Accordion,
  Breadcrumb,
  Divider,
  Grid,
  Kbd,
  Progress,
  Stack,
  StatCard,
  Stepper,
  Toggle,
  ToggleGroup,
} from '@vibe-ui/react';
import './ButtonDocs.css';

export function UtilitiesDocs() {
  const [bold, setBold] = useState(false);
  const [align, setAlign] = useState('left');

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Stepper, Accordion, Progress &amp; Utilities</h1>
            <p className="docs-subtitle">
              Disclosure, progress indicators, toolbar toggles, and layout primitives.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Stepper</h2>
          <div className="docs-card">
            <Stepper
              steps={[
                { label: 'Workspace', status: 'complete' },
                { label: 'Billing (#INV-2048)', status: 'current' },
                { label: 'Deploy', status: 'upcoming' },
              ]}
            />
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Accordion</h2>
          <Accordion
            defaultOpenId="1"
            items={[
              {
                id: '1',
                title: 'How are workspace invoices calculated?',
                content: 'Invoices are billed monthly based on active seats. Team plan is $420/month.',
              },
              {
                id: '2',
                title: 'Can we export audit logs to S3?',
                content: 'Yes, Enterprise workspaces support hourly JSONL exports to eu-west-2 or us-east-1.',
              },
            ]}
          />
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Progress &amp; StatCard</h2>
          <div className="docs-card">
            <Progress value={68} label="Migration progress" />
            <Grid columns={2} gap={16}>
              <StatCard label="Open tasks" value="13" delta={{ label: '-3', variant: 'success' }} />
              <StatCard label="Latest invoice" value="INV-2048" delta={{ label: 'Paid', variant: 'accent' }} />
            </Grid>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">Toggle, ToggleGroup, Breadcrumb, Kbd &amp; Divider</h2>
          <div className="docs-card">
            <Stack gap={16}>
              <Breadcrumb
                items={[
                  { label: 'Acme Workspace', href: '#home' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Checkout redesign' },
                ]}
              />
              <Divider />
              <Stack direction="row" gap={12} align="center">
                <Toggle pressed={bold} onPressedChange={setBold}>
                  Bold
                </Toggle>
                <Divider orientation="vertical" />
                <ToggleGroup
                  value={align}
                  onValueChange={setAlign}
                  items={[
                    { value: 'left', label: 'Left' },
                    { value: 'center', label: 'Center' },
                    { value: 'right', label: 'Right' },
                  ]}
                />
                <Kbd>⌘K</Kbd>
              </Stack>
            </Stack>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Toggle with blue fill; pressed state stays neutral (`bg-subtle`).</li>
              <li>Do not use Stepper for non-linear navigation; use Tabs or SideNav.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
