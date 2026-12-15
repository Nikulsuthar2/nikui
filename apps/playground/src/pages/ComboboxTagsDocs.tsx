import React, { useState } from 'react';
import { Combobox, FormField, Input, TagInput } from '@vibe-ui/react';
import './ButtonDocs.css';
import './InputDocs.css';

const SERVICE_OPTIONS = [
  { value: 'billing-api', label: 'billing-api' },
  { value: 'checkout-web', label: 'checkout-web' },
  { value: 'auth-gateway', label: 'auth-gateway' },
  { value: 'webhook-worker', label: 'webhook-worker' },
];

export function ComboboxTagsDocs() {
  const [service, setService] = useState('billing-api');
  const [tags, setTags] = useState(['prod', 'eu-west-2', 'payments']);

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Combobox, TagInput &amp; FormField</h1>
            <p className="docs-subtitle">
              Free-text combobox, removable capsule tag input, and shared FormField wrapper.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">Combobox</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <Combobox
                label="Target service"
                options={SERVICE_OPTIONS}
                value={service}
                onChange={setService}
                helperText="Select a service or enter a custom endpoint."
              />
              <Combobox
                label="Target service (error)"
                options={SERVICE_OPTIONS}
                defaultValue="unknown-svc"
                error
                errorText="Service not registered in eu-west-2."
              />
              <Combobox
                label="Target service (disabled)"
                options={SERVICE_OPTIONS}
                defaultValue="auth-gateway"
                disabled
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">TagInput</h2>
          <div className="docs-card">
            <div className="docs-input-grid">
              <TagInput
                label="Deployment labels"
                tags={tags}
                onTagsChange={setTags}
                helperText="Press Enter or comma to add. Backspace removes the last tag."
              />
              <TagInput
                label="Allowed domains (error)"
                defaultTags={['acme.io']}
                error
                errorText="At least two verified domains required."
              />
              <TagInput
                label="Locked labels (disabled)"
                defaultTags={['soc2', 'pci-dss']}
                disabled
              />
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">FormField wrapper</h2>
          <div className="docs-card">
            <FormField label="Custom field slot" helperText="Wraps any control with Label + HelperText / ErrorText.">
              <Input label="Internal token" defaultValue="tok_live_9482a" />
            </FormField>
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
                  <td><code className="docs-code">ArrowUp</code> / <code className="docs-code">ArrowDown</code></td>
                  <td>Moves highlight through Combobox options.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Enter</code> / <code className="docs-code">,</code></td>
                  <td>Selects Combobox option or commits a new chip in TagInput.</td>
                </tr>
                <tr>
                  <td><code className="docs-code">Backspace</code></td>
                  <td>Removes the last chip in TagInput when the text input is empty.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">When not to use this</h2>
          <div className="docs-card">
            <ul className="docs-note-list">
              <li>Do not use Combobox when free text is disallowed; use Select instead.</li>
              <li>Do not use TagInput for single-value selection; use Select or RadioGroup.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
