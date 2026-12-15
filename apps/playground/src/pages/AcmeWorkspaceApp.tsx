import React, { useState } from 'react';
import {
  AppShell,
  AuthPage,
  Badge,
  Button,
  Card,
  Checkbox,
  DashboardPage,
  DetailPage,
  Dialog,
  FormActions,
  FormRow,
  FormSection,
  Input,
  ListPage,
  Select,
  SettingsPage,
  Switch,
  toast,
  type NavItem,
  type NavSection,
} from '@vibe-ui/react';

type Route =
  | '/sign-in'
  | '/dashboard'
  | '/projects'
  | '/projects/checkout-redesign'
  | '/settings';

interface ProjectItem {
  id: string;
  name: string;
  updated: string;
  tasks: number;
  status: 'active' | 'review';
  owner: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'checkout-redesign',
    name: 'Checkout redesign',
    updated: 'Updated 2 hours ago',
    tasks: 4,
    status: 'active',
    owner: 'Maya Chen',
  },
  {
    id: 'q3-onboarding-flow',
    name: 'Q3 onboarding flow',
    updated: 'Updated yesterday',
    tasks: 7,
    status: 'review',
    owner: 'Liam Patel',
  },
  {
    id: 'billing-webhooks',
    name: 'Billing webhooks',
    updated: 'Updated 3 days ago',
    tasks: 2,
    status: 'active',
    owner: 'Sofia Morales',
  },
];

function GridIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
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

function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const BOTTOM_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: <GridIcon />, href: '/dashboard' },
  { label: 'Projects', icon: <FolderIcon />, href: '/projects', badge: 3 },
  { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
  { label: 'Sign out', icon: <LockIcon />, href: '/sign-in' },
];

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Workspace',
    items: [
      { label: 'Dashboard', icon: <GridIcon />, href: '/dashboard' },
      { label: 'Projects', icon: <FolderIcon />, href: '/projects', badge: 3 },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
      { label: 'Sign in', icon: <LockIcon />, href: '/sign-in' },
    ],
  },
];

export function AcmeWorkspaceApp() {
  const [route, setRoute] = useState<Route>('/dashboard');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [inviteOpen, setInviteOpen] = useState(false);

  // Auth state
  const [email, setEmail] = useState('maya.chen@acme.io');
  const [emailError, setEmailError] = useState(false);

  // Settings state
  const [orgName, setOrgName] = useState('Acme Workspace');
  const [orgError, setOrgError] = useState(false);
  const [plan, setPlan] = useState('team');
  const [deployAlerts, setDeployAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [saving, setSaving] = useState(false);

  if (route === '/sign-in') {
    return (
      <AuthPage
        title="Sign in to Acme Workspace"
        description="Access projects, billing (#INV-2048), and team settings."
        footerLink={{
          label: 'Back to Dashboard',
          onClick: () => setRoute('/dashboard'),
        }}
      >
        <Input
          label="Work email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (e.target.value.includes('@')) setEmailError(false);
          }}
          onBlur={() => setEmailError(!email.includes('@'))}
          error={emailError}
          errorText="Enter a valid work email."
        />
        <Input label="Password" type="password" defaultValue="••••••••••••" />
        <Button
          variant="primary"
          onClick={() => {
            if (!email.includes('@')) {
              setEmailError(true);
              return;
            }
            toast.success('Signed in as Maya Chen');
            setRoute('/dashboard');
          }}
        >
          Sign in
        </Button>
      </AuthPage>
    );
  }

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <AppShell
        topBar={{
          title: 'Acme Workspace',
          primaryAction: { label: 'Invite teammate', onClick: () => setInviteOpen(true) },
        }}
        navigation={{
          sections: NAV_SECTIONS,
          bottomItems: BOTTOM_ITEMS,
          activeHref: route.startsWith('/projects/') ? '/projects' : route,
          onNavigate: (href) => setRoute(href as Route),
        }}
      >
        {route === '/dashboard' && (
          <DashboardPage
            header={{
              title: 'Dashboard',
              description: 'Overview for Acme Workspace on the Team plan ($420/month).',
              actions: (
                <Button variant="secondary" onClick={() => setRoute('/projects')}>
                  View all projects
                </Button>
              ),
            }}
            stats={[
              { label: 'Active projects', value: '3', delta: { label: 'On track', variant: 'success' } },
              { label: 'Open tasks', value: '13' },
              { label: 'Team members', value: '14' },
              { label: 'Latest invoice', value: 'INV-2048', delta: { label: 'Paid', variant: 'accent' } },
            ]}
            cards={
              <>
                {PROJECTS.slice(0, 2).map((p) => (
                  <Card
                    key={p.id}
                    variant="interactive"
                    title={p.name}
                    description={`${p.updated} • Owner: ${p.owner}`}
                    onClick={() => setRoute('/projects/checkout-redesign')}
                  >
                    {p.tasks} open tasks remaining.
                  </Card>
                ))}
              </>
            }
          />
        )}

        {route === '/projects' && (
          <ListPage
            header={{
              title: 'Projects',
              description: 'All active initiatives across Acme Workspace.',
            }}
            searchValue={search}
            onSearchChange={setSearch}
            filterOptions={[
              { value: 'all', label: 'All statuses' },
              { value: 'active', label: 'Active' },
              { value: 'review', label: 'Pending review' },
            ]}
            filterValue={statusFilter}
            onFilterChange={setStatusFilter}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            isEmpty={filteredProjects.length === 0}
            emptyState={{
              icon: <FolderIcon />,
              title: 'No matching projects',
              description: 'Adjust your search query or status filter to see projects.',
              action: {
                label: 'Reset filters',
                onClick: () => {
                  setSearch('');
                  setStatusFilter('all');
                },
              },
            }}
          >
            <div className={viewMode === 'grid' ? 'ui-dashboard-grid' : 'ui-form-sections'}>
              {filteredProjects.map((p) => (
                <Card
                  key={p.id}
                  variant="interactive"
                  title={p.name}
                  description={`${p.updated} • ${p.owner}`}
                  onClick={() => setRoute('/projects/checkout-redesign')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{p.tasks} open tasks</span>
                    <Badge variant={p.status === 'active' ? 'success' : 'neutral'} dot>
                      {p.status === 'active' ? 'Active' : 'Pending review'}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </ListPage>
        )}

        {route === '/projects/checkout-redesign' && (
          <DetailPage
            title="Checkout redesign"
            description="Streamlining payment step validation and receipt emails for INV-2048+."
            breadcrumb={[
              { label: 'Projects', onClick: () => setRoute('/projects') },
              { label: 'Checkout redesign' },
            ]}
            actions={
              <Button variant="primary" onClick={() => toast.success('Release v2.14.3 deployed')}>
                Deploy release
              </Button>
            }
            tabs={[
              {
                value: 'overview',
                label: 'Overview',
                content: (
                  <Card title="Project summary" description="Owner: Maya Chen">
                    4 open tasks remaining. Connected to Team billing plan (#INV-2048).
                  </Card>
                ),
              },
              {
                value: 'tasks',
                label: 'Tasks',
                count: 4,
                content: (
                  <Card title="Open tasks">
                    Validate card expiry edge cases · Add webhook retry backoff · Verify dark mode contrast · QA 375px layout.
                  </Card>
                ),
              },
              {
                value: 'activity',
                label: 'Activity',
                content: (
                  <Card title="Recent activity">
                    Maya Chen updated Checkout redesign 2 hours ago.
                  </Card>
                ),
              },
            ]}
          />
        )}

        {route === '/settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!orgName.trim()) {
                setOrgError(true);
                return;
              }
              setSaving(true);
              window.setTimeout(() => {
                setSaving(false);
                toast.success('Acme Workspace settings saved');
              }, 700);
            }}
          >
            <SettingsPage
              header={{
                title: 'Settings',
                description: 'Configure workspace identity, billing plan, and alert preferences.',
              }}
              sections={[{ title: 'Settings', items: [{ label: 'General', icon: <SettingsIcon />, href: '/settings' }] }]}
              activeSection="/settings"
              onSectionChange={() => {}}
            >
              <FormSection title="Workspace" description="Shown on invoices such as INV-2048.">
                <FormRow>
                  <Input
                    label="Workspace name"
                    value={orgName}
                    onChange={(e) => {
                      setOrgName(e.target.value);
                      if (e.target.value.trim()) setOrgError(false);
                    }}
                    onBlur={() => setOrgError(!orgName.trim())}
                    error={orgError}
                    errorText="Workspace name cannot be empty."
                  />
                  <Select
                    label="Billing plan"
                    value={plan}
                    onChange={setPlan}
                    options={[
                      { value: 'starter', label: 'Starter ($120/mo)' },
                      { value: 'team', label: 'Team ($420/mo)' },
                      { value: 'enterprise', label: 'Enterprise (Custom)' },
                    ]}
                  />
                </FormRow>
              </FormSection>

              <FormSection title="Notifications" description="Manage automated alerts.">
                <Switch
                  label="Email me when a deploy fails"
                  checked={deployAlerts}
                  onChange={(e) => setDeployAlerts(e.target.checked)}
                />
                <Checkbox
                  label="Send weekly summary"
                  checked={weeklySummary}
                  onChange={(e) => setWeeklySummary(e.target.checked)}
                />
              </FormSection>

              <FormActions>
                <Button variant="secondary" disabled={saving} onClick={() => setOrgName('Acme Workspace')}>
                  Reset
                </Button>
                <Button type="submit" variant="primary" loading={saving}>
                  Save changes
                </Button>
              </FormActions>
            </SettingsPage>
          </form>
        )}
      </AppShell>

      <Dialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        title="Invite teammate"
        description="Add a member to Acme Workspace."
        footer={
          <>
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setInviteOpen(false);
                toast.success('Invitation sent');
              }}
            >
              Send invite
            </Button>
          </>
        }
      >
        <Input label="Work email" placeholder="teammate@acme.io" />
        <Select
          label="Role"
          defaultValue="member"
          options={[
            { value: 'admin', label: 'Admin' },
            { value: 'member', label: 'Member' },
            { value: 'viewer', label: 'Viewer' },
          ]}
        />
      </Dialog>
    </>
  );
}
