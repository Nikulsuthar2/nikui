import React, { useState } from 'react';
import {
  AuthPage,
  Badge,
  Button,
  Card,
  Checkbox,
  DashboardPage,
  DetailPage,
  EmptyState,
  FormActions,
  FormRow,
  FormSection,
  Input,
  ListPage,
  Select,
  SettingsPage,
  Switch,
  toast,
} from '@vibe-ui/react';
import './ButtonDocs.css';

export function TemplatesDocs() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [settingsSection, setSettingsSection] = useState('#general');
  const [workspaceName, setWorkspaceName] = useState('Acme Workspace');
  const [workspaceError, setWorkspaceError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authError, setAuthError] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workspaceName.trim()) {
      setWorkspaceError(true);
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      toast.success('Workspace settings saved');
    }, 700);
  };

  return (
    <main className="docs-page">
      <div className="docs-container">
        <header className="docs-header">
          <div>
            <h1 className="docs-title">Templates</h1>
            <p className="docs-subtitle">
              Page templates composed strictly from existing library components with zero custom visual styles.
            </p>
          </div>
        </header>

        <section className="docs-section">
          <h2 className="docs-section-title">DashboardPage</h2>
          <div className="docs-card">
            <DashboardPage
              header={{
                title: 'Workspace overview',
                description: 'Active projects, team velocity, and recent billing activity.',
                actions: <Button variant="primary" size="sm">New project</Button>,
              }}
              stats={[
                { label: 'Active projects', value: '12', delta: { label: '+2', variant: 'success' } },
                { label: 'Open tasks', value: '27' },
                { label: 'Team members', value: '14' },
                { label: 'Monthly spend', value: '$420', delta: { label: 'Team', variant: 'accent' } },
              ]}
              cards={
                <>
                  <Card title="Checkout redesign" description="Updated 2 hours ago">
                    4 open tasks remaining. Invoice #INV-2048 cleared.
                  </Card>
                  <Card title="Q3 onboarding flow" description="Updated yesterday">
                    7 open tasks remaining. Awaiting copy review.
                  </Card>
                </>
              }
            />
          </div>
          <p className="docs-section-desc">
            <strong>When not to use this:</strong> Do not use DashboardPage for single-entity detail views or long settings forms.
          </p>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">SettingsPage</h2>
          <div className="docs-card">
            <form onSubmit={handleSave}>
              <SettingsPage
                header={{
                  title: 'Workspace settings',
                  description: 'Manage general details, region, and notification preferences.',
                }}
                sections={[
                  {
                    title: 'Settings',
                    items: [
                      { label: 'General', icon: null, href: '#general' },
                      { label: 'Notifications', icon: null, href: '#notifications' },
                    ],
                  },
                ]}
                activeSection={settingsSection}
                onSectionChange={setSettingsSection}
              >
                <FormSection
                  title="General"
                  description="Displayed across invoices and workspace emails."
                >
                  <FormRow>
                    <Input
                      label="Workspace name"
                      value={workspaceName}
                      onChange={(e) => {
                        setWorkspaceName(e.target.value);
                        if (e.target.value.trim()) setWorkspaceError(false);
                      }}
                      onBlur={() => setWorkspaceError(!workspaceName.trim())}
                      error={workspaceError}
                      errorText="Workspace name is required."
                    />
                    <Select
                      label="Region"
                      defaultValue="eu-west"
                      options={[
                        { value: 'eu-west', label: 'EU West' },
                        { value: 'us-east', label: 'US East' },
                      ]}
                    />
                  </FormRow>
                </FormSection>

                <FormSection title="Alerts" description="Control deployment and digest notifications.">
                  <Switch label="Email me when a deploy fails" defaultChecked />
                  <Checkbox label="Send weekly summary" defaultChecked />
                </FormSection>

                <FormActions>
                  <Button variant="secondary" disabled={saving}>
                    Reset
                  </Button>
                  <Button type="submit" variant="primary" loading={saving}>
                    Save changes
                  </Button>
                </FormActions>
              </SettingsPage>
            </form>
          </div>
          <p className="docs-section-desc">
            <strong>When not to use this:</strong> Do not use SettingsPage for quick modal confirmations; use Dialog or Sheet.
          </p>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">AuthPage</h2>
          <div className="docs-card" style={{ padding: 0, overflow: 'hidden' }}>
            <AuthPage
              title={isSignUp ? 'Create Acme account' : 'Sign in to Acme Workspace'}
              description="Use your company email to continue."
              footerLink={{
                label: isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up',
                onClick: () => setIsSignUp((v) => !v),
              }}
            >
              <Input
                label="Work email"
                placeholder="name@company.com"
                value={authEmail}
                onChange={(e) => {
                  setAuthEmail(e.target.value);
                  if (e.target.value.includes('@')) setAuthError(false);
                }}
                onBlur={() => setAuthError(!authEmail.includes('@'))}
                error={authError}
                errorText="Enter a valid work email."
              />
              <Input label="Password" type="password" placeholder="••••••••" />
              <Button variant="primary" onClick={() => setAuthError(!authEmail.includes('@'))}>
                {isSignUp ? 'Create account' : 'Sign in'}
              </Button>
            </AuthPage>
          </div>
          <p className="docs-section-desc">
            <strong>When not to use this:</strong> Do not wrap AuthPage inside AppShell navigation.
          </p>
        </section>

        <section className="docs-section">
          <h2 className="docs-section-title">ListPage, DetailPage &amp; EmptyState</h2>
          <div className="docs-card" style={{ gap: 'var(--ui-space-32)' }}>
            <ListPage
              header={{ title: 'Projects', description: 'Track active engineering initiatives.' }}
              searchValue={search}
              onSearchChange={setSearch}
              filterOptions={[
                { value: 'all', label: 'All' },
                { value: 'active', label: 'Active' },
              ]}
              filterValue={status}
              onFilterChange={setStatus}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              isEmpty={search.trim().toLowerCase() === 'none'}
              emptyState={{
                icon: <Badge variant="neutral">0</Badge>,
                title: 'No matching projects',
                description: 'Try clearing your search filter or create a new project.',
                action: { label: 'Clear search', onClick: () => setSearch('') },
              }}
            >
              <div className={viewMode === 'grid' ? 'ui-dashboard-grid' : 'ui-form-sections'}>
                <Card title="Checkout redesign" description="Updated 2 hours ago">
                  4 open tasks • <Badge variant="success">Active</Badge>
                </Card>
                <Card title="Q3 onboarding flow" description="Updated yesterday">
                  7 open tasks • <Badge variant="neutral">Pending review</Badge>
                </Card>
              </div>
            </ListPage>

            <DetailPage
              title="Checkout redesign"
              description="Streamlining payment step validation and receipt emails."
              breadcrumb={[{ label: 'Projects', href: '#projects' }, { label: 'Checkout redesign' }]}
              actions={<Button variant="primary" size="sm">Deploy</Button>}
              tabs={[
                { value: 'overview', label: 'Overview', content: <span>4 open tasks • Owner: Maya Chen</span> },
                { value: 'tasks', label: 'Tasks', count: 4, content: <span>1. Update Stripe webhook handler</span> },
                { value: 'activity', label: 'Activity', content: <span>Maya Chen pushed 3 commits 2 hours ago.</span> },
              ]}
            />

            <EmptyState
              icon={<span aria-hidden="true">0</span>}
              title="No archived invoices"
              description="Invoices remain active for 12 months before moving to the archive."
              action={{ label: 'View active invoices', onClick: () => {} }}
            />
          </div>
          <p className="docs-section-desc">
            <strong>When not to use this:</strong> Do not use ListPage for 2–3 static items; use a simple Card grid instead.
          </p>
        </section>
      </div>
    </main>
  );
}
