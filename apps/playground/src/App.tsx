import React, { useEffect, useState } from 'react';
import '@vibe-ui/theme/tokens.css';
import { Button, Toaster, type ButtonRadius } from '@vibe-ui/react';
import { ButtonDocs } from './pages/ButtonDocs';
import { InputDocs } from './pages/InputDocs';
import { SelectionDocs } from './pages/SelectionDocs';
import { SelectDocs } from './pages/SelectDocs';
import { CardDocs } from './pages/CardDocs';
import { DialogDocs } from './pages/DialogDocs';
import { TabsDocs } from './pages/TabsDocs';
import { BadgeDocs } from './pages/BadgeDocs';
import { ToastDocs } from './pages/ToastDocs';
import { NavigationDocs } from './pages/NavigationDocs';
import { TemplatesDocs } from './pages/TemplatesDocs';
import { AcmeWorkspaceApp } from './pages/AcmeWorkspaceApp';

type PageId =
  | 'acme'
  | 'button'
  | 'input'
  | 'selection'
  | 'select'
  | 'card'
  | 'dialog'
  | 'tabs'
  | 'badge'
  | 'toast'
  | 'navigation'
  | 'templates';

const PAGES: { id: PageId; label: string }[] = [
  { id: 'acme', label: 'Acme Workspace' },
  { id: 'tabs', label: 'Tabs' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'templates', label: 'Templates' },
  { id: 'button', label: 'Button' },
  { id: 'input', label: 'Input' },
  { id: 'selection', label: 'Selection' },
  { id: 'select', label: 'Select' },
  { id: 'card', label: 'Card' },
  { id: 'dialog', label: 'Dialog' },
  { id: 'badge', label: 'Badge' },
  { id: 'toast', label: 'Toast' },
];

const SHAPES: ButtonRadius[] = ['capsule', 'rounded', 'square', 'sharp'];

export default function App() {
  const [page, setPage] = useState<PageId>('acme');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [shape, setShape] = useState<ButtonRadius>('rounded');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-shape', shape);
  }, [shape]);

  return (
    <div className="docs-page">
      <nav className="docs-nav" aria-label="Component documentation" style={{ flexWrap: 'wrap', paddingBottom: 'var(--ui-space-12)' }}>
        <div className="docs-nav-tabs" role="tablist" style={{ flexWrap: 'wrap' }}>
          {PAGES.map((p) => (
            <Button
              key={p.id}
              variant={page === p.id ? 'primary' : 'ghost'}
              size="sm"
              role="tab"
              aria-selected={page === p.id}
              onClick={() => setPage(p.id)}
            >
              {p.label}
            </Button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ui-space-8)', flexWrap: 'wrap' }}>
          <div className="docs-shape-switcher" role="group" aria-label="Shape preset">
            {SHAPES.map((s) => (
              <Button
                key={s}
                variant={shape === s ? 'primary' : 'ghost'}
                size="sm"
                aria-pressed={shape === s}
                onClick={() => setShape(s)}
              >
                {s}
              </Button>
            ))}
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </Button>
        </div>
      </nav>
      {page === 'acme' && <AcmeWorkspaceApp />}
      {page === 'button' && <ButtonDocs />}
      {page === 'input' && <InputDocs />}
      {page === 'selection' && <SelectionDocs />}
      {page === 'select' && <SelectDocs />}
      {page === 'card' && <CardDocs />}
      {page === 'dialog' && <DialogDocs />}
      {page === 'tabs' && <TabsDocs />}
      {page === 'badge' && <BadgeDocs />}
      {page === 'toast' && <ToastDocs />}
      {page === 'navigation' && <NavigationDocs />}
      {page === 'templates' && <TemplatesDocs />}
      <Toaster />
    </div>
  );
}
