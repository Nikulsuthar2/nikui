import React, { useState } from 'react';
import '@vibe-ui/theme/tokens.css';
import {
  AppShell,
  AuthPage,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  ColorPicker,
  CommandPalette,
  DashboardPage,
  DetailPage,
  Dialog,
  FormActions,
  FormRow,
  FormSection,
  Input,
  ListPage,
  NumberInput,
  PasswordInput,
  PhoneInput,
  RadioCard,
  Select,
  SettingsPage,
  Switch,
  Tabs,
  ThemeProvider,
  Toaster,
  toast,
  useTheme,
  type ButtonRadius,
  type NavItem,
  type NavSection,
} from '@vibe-ui/react';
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
import { ListViewDocs } from './pages/ListViewDocs';
import { FoundationsDocs } from './pages/FoundationsDocs';
import { TextareaDocs } from './pages/TextareaDocs';
import { ComboboxTagsDocs } from './pages/ComboboxTagsDocs';
import { OverlaysDocs } from './pages/OverlaysDocs';
import { ContentDataDocs } from './pages/ContentDataDocs';
import { UtilitiesDocs } from './pages/UtilitiesDocs';
import { AdvancedDocs } from './pages/AdvancedDocs';
import { InfrastructureDocs } from './pages/InfrastructureDocs';
import { ScrollbarsDocs } from './pages/ScrollbarsDocs';
import { InputExtensionsDocs } from './pages/InputExtensionsDocs';
import { SelectionContentDocs } from './pages/SelectionContentDocs';
import { CalendarDocs } from './pages/CalendarDocs';
import { ColorPickerDocs } from './pages/ColorPickerDocs';
import { Phase12Docs } from './pages/Phase12Docs';

type AppRoute =
  | '/dashboard'
  | '/projects'
  | '/projects/checkout-redesign'
  | '/settings'
  | '/sign-in'
  | '/docs/foundations'
  | '/docs/infrastructure'
  | '/docs/scrollbars'
  | '/docs/button'
  | '/docs/input'
  | '/docs/textarea'
  | '/docs/input-extensions'
  | '/docs/selection'
  | '/docs/select'
  | '/docs/combobox'
  | '/docs/badge'
  | '/docs/card'
  | '/docs/selection-content'
  | '/docs/listview'
  | '/docs/table'
  | '/docs/dialog'
  | '/docs/overlays'
  | '/docs/tabs'
  | '/docs/toast'
  | '/docs/navigation'
  | '/docs/templates'
  | '/docs/utilities'
  | '/docs/advanced'
  | '/docs/calendar'
  | '/docs/color-picker'
  | '/docs/phase12';;

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M3 7.5 12 12l9-4.5M12 12v9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'NIKUI Workspace',
    items: [
      { label: 'Dashboard', icon: <GridIcon />, href: '/dashboard' },
      { label: 'Projects', icon: <FolderIcon />, href: '/projects', badge: 3 },
      { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
      { label: 'Sign in', icon: <LockIcon />, href: '/sign-in' },
    ],
  },
  {
    title: 'Primitives',
    items: [
      { label: 'Foundations', icon: <BoxIcon />, href: '/docs/foundations' },
      { label: 'Infrastructure', icon: <BoxIcon />, href: '/docs/infrastructure' },
      { label: 'Scrollbars', icon: <BoxIcon />, href: '/docs/scrollbars' },
      { label: 'Button', icon: <BoxIcon />, href: '/docs/button' },
      { label: 'Input', icon: <BoxIcon />, href: '/docs/input' },
      { label: 'Textarea', icon: <BoxIcon />, href: '/docs/textarea' },
      { label: 'Input Extensions', icon: <BoxIcon />, href: '/docs/input-extensions' },
      { label: 'Checkbox / Radio / Switch', icon: <BoxIcon />, href: '/docs/selection' },
      { label: 'Select', icon: <BoxIcon />, href: '/docs/select' },
      { label: 'Combobox & Tags', icon: <BoxIcon />, href: '/docs/combobox' },
      { label: 'Badge', icon: <BoxIcon />, href: '/docs/badge' },
    ],
  },
  {
    title: 'Composites',
    items: [
      { label: 'Card', icon: <BoxIcon />, href: '/docs/card' },
      { label: 'Cards, Media & Carousel', icon: <BoxIcon />, href: '/docs/selection-content' },
      { label: 'ListView & DetailList', icon: <BoxIcon />, href: '/docs/listview' },
      { label: 'Table, Alert & Avatar', icon: <BoxIcon />, href: '/docs/table' },
      { label: 'Dialog & Sheet', icon: <BoxIcon />, href: '/docs/dialog' },
      { label: 'Tooltip & Menus', icon: <BoxIcon />, href: '/docs/overlays' },
      { label: 'Tabs', icon: <BoxIcon />, href: '/docs/tabs' },
      { label: 'Toast', icon: <BoxIcon />, href: '/docs/toast' },
      { label: 'Navigation', icon: <BoxIcon />, href: '/docs/navigation' },
      { label: 'Templates', icon: <BoxIcon />, href: '/docs/templates' },
      { label: 'Stepper & Utilities', icon: <BoxIcon />, href: '/docs/utilities' },
      { label: 'Date, Slider & Chart', icon: <BoxIcon />, href: '/docs/advanced' },
      { label: 'Calendar', icon: <BoxIcon />, href: '/docs/calendar' },
      { label: 'ColorPicker & Dates', icon: <BoxIcon />, href: '/docs/color-picker' },
      { label: 'Overlays & Feedback', icon: <BoxIcon />, href: '/docs/phase12' },
    ],
  },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: <GridIcon />, href: '/dashboard' },
  { label: 'Projects', icon: <FolderIcon />, href: '/projects', badge: 3 },
  { label: 'Components', icon: <BoxIcon />, href: '/docs/tabs' },
  { label: 'Settings', icon: <SettingsIcon />, href: '/settings' },
  { label: 'Sign in', icon: <LockIcon />, href: '/sign-in' },
];

const PROJECTS = [
  { id: 'checkout-redesign', name: 'Checkout redesign', updated: 'Updated 2 hours ago', tasks: 4, status: 'active' as const, owner: 'Maya Chen' },
  { id: 'q3-onboarding-flow', name: 'Q3 onboarding flow', updated: 'Updated yesterday', tasks: 7, status: 'review' as const, owner: 'Liam Patel' },
  { id: 'billing-webhooks', name: 'Billing webhooks', updated: 'Updated 3 days ago', tasks: 2, status: 'active' as const, owner: 'Sofia Morales' },
];

function AppContent() {
  const [route, setRoute] = useState<AppRoute>('/dashboard');
  const { mode: theme, setMode: setTheme, shape, setShape } = useTheme();

  // Workspace demo state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [email, setEmail] = useState('maya.chen@nikui.io');
  const [emailError, setEmailError] = useState(false);
  const [orgName, setOrgName] = useState('NIKUI Workspace');
  const [orgError, setOrgError] = useState(false);
  const [plan, setPlan] = useState('team');
  const [deployAlerts, setDeployAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [apiSecret, setApiSecret] = useState('sk_live_99482a');
  const [seatLimit, setSeatLimit] = useState(14);
  const [onCallPhone, setOnCallPhone] = useState('(415) 555-0142');
  const [brandHex, setBrandHex] = useState('#0A84FF');

  const shapeControl = (
    <Tabs
      variant="segmented"
      value={shape}
      onValueChange={(v) => setShape(v as ButtonRadius)}
      items={[
        { value: 'capsule', label: 'Capsule' },
        { value: 'rounded', label: 'Rounded' },
        { value: 'square', label: 'Square' },
        { value: 'sharp', label: 'Sharp' },
      ]}
    />
  );

  if (route === '/sign-in') {
    return (
      <>
        <AuthPage
          title="Sign in to NIKUI Workspace"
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
        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          commands={[
            { id: 'dash', label: 'Go to Dashboard', shortcut: 'G D', onSelect: () => setRoute('/dashboard') },
            { id: 'proj', label: 'Go to Projects', shortcut: 'G P', onSelect: () => setRoute('/projects') },
            { id: 'set', label: 'Go to Settings', shortcut: 'G S', onSelect: () => setRoute('/settings') },
            { id: 'theme', label: 'Toggle Light / Dark mode', shortcut: 'T', onSelect: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')) },
          ]}
        />
        <Toaster />
      </>
    );
  }

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const SunMoonIcon = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 1.5v1.25M8 13.25V14.5M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M12.6 3.4l-.9.9M4.3 11.7l-.9.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  return (
    <>
      <AppShell
        topBar={{
          title: 'NIKUI Workspace',
          actions: [
            {
              icon: SunMoonIcon,
              label: `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`,
              onClick: () => setTheme(theme === 'light' ? 'dark' : 'light'),
            },
          ],
          primaryAction: { label: 'Invite teammate', onClick: () => setInviteOpen(true) },
        }}
        navigation={{
          sections: NAV_SECTIONS,
          bottomItems: BOTTOM_ITEMS,
          activeHref: route.startsWith('/projects/') ? '/projects' : route,
          onNavigate: (href) => setRoute(href as AppRoute),
          footer: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-8)', paddingTop: 'var(--ui-space-8)', borderTop: 'var(--ui-elevation-0-border)' }}>
              <span style={{ fontSize: 'var(--ui-font-size-12)', color: 'var(--ui-text-secondary)', fontWeight: 'var(--ui-font-weight-medium)' }}>
                Shape preset
              </span>
              <Tabs
                variant="segmented"
                fullWidth
                value={shape}
                onValueChange={(v) => setShape(v as ButtonRadius)}
                items={[
                  { value: 'capsule', label: 'Cap' },
                  { value: 'rounded', label: 'Rnd' },
                  { value: 'square', label: 'Sqr' },
                  { value: 'sharp', label: 'Shp' },
                ]}
              />
            </div>
          ),
        }}
      >
        {/* Top segmented bar inside main for quick Shape + Theme testing */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--ui-space-12)',
            marginBottom: 'var(--ui-space-24)',
            paddingBottom: 'var(--ui-space-16)',
            borderBottom: 'var(--ui-elevation-0-border)',
          }}
        >
          {shapeControl}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </Button>
        </div>

        {route === '/dashboard' && (
          <DashboardPage
            header={{
              title: 'Dashboard',
              description: 'Overview for NIKUI Workspace on the Team plan ($420/month).',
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
              description: 'All active initiatives across NIKUI Workspace.',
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
                toast.success('NIKUI Workspace settings saved');
              }, 700);
            }}
          >
            {bannerVisible && (
              <div style={{ marginBottom: 'var(--ui-space-24)' }}>
                <Banner
                  variant="info"
                  action={{ label: 'View invoice', onClick: () => toast.info('Invoice INV-2048 paid') }}
                  onDismiss={() => setBannerVisible(false)}
                >
                  Team plan renews on January 1, 2027 ($420/month).
                </Banner>
              </div>
            )}
            <SettingsPage
              header={{
                title: 'Settings',
                description: 'Configure workspace identity, billing plan, security, and brand accent.',
              }}
              sections={[{ title: 'Settings', items: [{ label: 'General', icon: <SettingsIcon />, href: '/settings' }] }]}
              activeSection="/settings"
              onSectionChange={() => { }}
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
                    onBlur={(e) => setOrgError(!e.target.value.trim())}
                    error={orgError}
                    errorText="Workspace name cannot be empty."
                  />
                  <NumberInput
                    label="Seat limit"
                    min={1}
                    max={100}
                    value={seatLimit}
                    onChange={setSeatLimit}
                  />
                </FormRow>
                <FormRow>
                  <PhoneInput
                    label="On-call phone"
                    value={onCallPhone}
                    onChange={setOnCallPhone}
                  />
                  <PasswordInput
                    label="Webhook signing secret"
                    value={apiSecret}
                    onChange={setApiSecret}
                  />
                </FormRow>
                <ColorPicker
                  label="Workspace accent"
                  value={brandHex}
                  onChange={setBrandHex}
                />
              </FormSection>

              <FormSection title="Plan" description="Select the active billing tier.">
                <div className="docs-card-grid" role="radiogroup" aria-label="Billing plan">
                  <RadioCard
                    name="settings-plan"
                    value="starter"
                    title="Starter"
                    price="$120 / mo"
                    description="Up to 5 seats"
                    checked={plan === 'starter'}
                    onChange={() => setPlan('starter')}
                  />
                  <RadioCard
                    name="settings-plan"
                    value="team"
                    title="Team"
                    badge="Active"
                    price="$420 / mo"
                    description="Unlimited projects"
                    checked={plan === 'team'}
                    onChange={() => setPlan('team')}
                  />
                </div>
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
                <Button variant="secondary" disabled={saving} onClick={() => setOrgName('NIKUI Workspace')}>
                  Reset
                </Button>
                <Button type="submit" variant="primary" loading={saving}>
                  Save changes
                </Button>
              </FormActions>
            </SettingsPage>
          </form>
        )}

        {route === '/docs/foundations' && <FoundationsDocs />}
        {route === '/docs/infrastructure' && <InfrastructureDocs />}
        {route === '/docs/scrollbars' && <ScrollbarsDocs />}
        {route === '/docs/button' && <ButtonDocs />}
        {route === '/docs/input' && <InputDocs />}
        {route === '/docs/textarea' && <TextareaDocs />}
        {route === '/docs/input-extensions' && <InputExtensionsDocs />}
        {route === '/docs/selection' && <SelectionDocs />}
        {route === '/docs/select' && <SelectDocs />}
        {route === '/docs/combobox' && <ComboboxTagsDocs />}
        {route === '/docs/badge' && <BadgeDocs />}
        {route === '/docs/card' && <CardDocs />}
        {route === '/docs/selection-content' && <SelectionContentDocs />}
        {route === '/docs/listview' && <ListViewDocs />}
        {route === '/docs/table' && <ContentDataDocs />}
        {route === '/docs/dialog' && <DialogDocs />}
        {route === '/docs/overlays' && <OverlaysDocs />}
        {route === '/docs/tabs' && <TabsDocs />}
        {route === '/docs/toast' && <ToastDocs />}
        {route === '/docs/navigation' && <NavigationDocs />}
        {route === '/docs/templates' && <TemplatesDocs />}
        {route === '/docs/utilities' && <UtilitiesDocs />}
        {route === '/docs/advanced' && <AdvancedDocs onOpenPalette={() => setPaletteOpen(true)} />}
        {route === '/docs/calendar' && <CalendarDocs />}
        {route === '/docs/color-picker' && <ColorPickerDocs />}
        {route === '/docs/phase12' && <Phase12Docs />}
      </AppShell>

      <Dialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        title="Invite teammate"
        description="Add a member to NIKUI Workspace."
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
        <Input label="Work email" placeholder="teammate@NIKUI.io" />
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
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        commands={[
          { id: 'dash', label: 'Go to Dashboard', shortcut: 'G D', onSelect: () => setRoute('/dashboard') },
          { id: 'proj', label: 'Go to Projects', shortcut: 'G P', onSelect: () => setRoute('/projects') },
          { id: 'set', label: 'Go to Settings', shortcut: 'G S', onSelect: () => setRoute('/settings') },
          { id: 'theme', label: 'Toggle Light / Dark mode', shortcut: 'T', onSelect: () => setTheme(theme === 'light' ? 'dark' : 'light') },
        ]}
      />
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultShape="rounded" defaultMode="light">
      <AppContent />
    </ThemeProvider>
  );
}
