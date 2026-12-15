import React from 'react';
import { Badge, type BadgeVariant } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { Card } from '../composites/Card';
import { SideNav, type NavSection } from '../composites/Navigation';
import { Tabs, type TabItem } from '../composites/Tabs';
import { Input } from '../primitives/Input';
import { Select, type SelectOption } from '../primitives/Select';
import { PageHeader, type BreadcrumbItem } from './PageHeader';
import './AppShell.css';

/* 1. EmptyState */
export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="ui-empty-state">
      <div className="ui-empty-state__icon">{icon}</div>
      <h3 className="ui-empty-state__title">{title}</h3>
      <p className="ui-empty-state__description">{description}</p>
      {action && (
        <Button variant="primary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* 2. DashboardPage */
export interface StatCardItem {
  label: string;
  value: string;
  delta?: { label: string; variant: BadgeVariant };
}

export interface DashboardPageProps {
  header: { title: string; description?: string; actions?: React.ReactNode };
  stats: StatCardItem[];
  cards: React.ReactNode;
  width?: 'page' | 'form';
}

export function DashboardPage({
  header,
  stats,
  cards,
  width = 'page',
}: DashboardPageProps) {
  return (
    <div className={`ui-page-container ui-page-container--${width}`}>
      <PageHeader {...header} />
      <div className="ui-stats-grid">
        {stats.map((stat) => (
          <Card key={stat.label} size="compact">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--ui-space-8)' }}>
              <span className="ui-stat-label">{stat.label}</span>
              {stat.delta && <Badge variant={stat.delta.variant}>{stat.delta.label}</Badge>}
            </div>
            <div className="ui-stat-value">{stat.value}</div>
          </Card>
        ))}
      </div>
      <div className="ui-dashboard-grid">{cards}</div>
    </div>
  );
}

/* 3. SettingsPage */
export interface SettingsPageProps {
  header: { title: string; description?: string };
  sections: NavSection[];
  activeSection: string;
  onSectionChange: (href: string) => void;
  children: React.ReactNode;
  width?: 'page' | 'form';
}

export function SettingsPage({
  header,
  sections,
  activeSection,
  onSectionChange,
  children,
  width = 'form',
}: SettingsPageProps) {
  return (
    <div className={`ui-page-container ui-page-container--${width}`}>
      <PageHeader {...header} />
      <div className="ui-settings-layout">
        <SideNav
          sections={sections}
          activeHref={activeSection}
          onNavigate={onSectionChange}
          ariaLabel="Settings sections"
          className="ui-settings-nav"
        />
        <div className="ui-form-sections">{children}</div>
      </div>
    </div>
  );
}

/* 4. AuthPage */
export interface AuthPageProps {
  logo?: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  footerLink?: { label: string; onClick: () => void };
}

export function AuthPage({
  logo,
  title,
  description,
  children,
  footerLink,
}: AuthPageProps) {
  return (
    <div className="ui-auth-page">
      <div className="ui-auth-card">
        <Card
          title={
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-12)' }}>
              {logo}
              <span>{title}</span>
            </div>
          }
          description={description}
          footer={
            footerLink ? (
              <Button variant="ghost" size="sm" onClick={footerLink.onClick}>
                {footerLink.label}
              </Button>
            ) : undefined
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ui-space-16)' }}>
            {children}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* 5. ListPage */
export interface ListPageProps {
  header: { title: string; description?: string; actions?: React.ReactNode };
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filterLabel?: string;
  filterOptions?: SelectOption[];
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  viewMode?: 'list' | 'grid';
  onViewModeChange?: (mode: 'list' | 'grid') => void;
  isEmpty?: boolean;
  emptyState?: EmptyStateProps;
  children: React.ReactNode;
  width?: 'page' | 'form';
}

export function ListPage({
  header,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search projects',
  filterLabel = 'Status',
  filterOptions,
  filterValue,
  onFilterChange,
  viewMode,
  onViewModeChange,
  isEmpty = false,
  emptyState,
  children,
  width = 'page',
}: ListPageProps) {
  return (
    <div className={`ui-page-container ui-page-container--${width}`}>
      <PageHeader {...header} />
      <div className="ui-filter-bar">
        <div className="ui-filter-bar__search">
          <Input
            label="Search"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            clearable
          />
        </div>
        {filterOptions && onFilterChange && (
          <div className="ui-filter-bar__select">
            <Select
              label={filterLabel}
              options={filterOptions}
              value={filterValue}
              onChange={onFilterChange}
            />
          </div>
        )}
        {viewMode && onViewModeChange && (
          <Tabs
            variant="segmented"
            value={viewMode}
            onValueChange={(v) => onViewModeChange(v as 'list' | 'grid')}
            items={[
              { value: 'list', label: 'List' },
              { value: 'grid', label: 'Grid' },
            ]}
          />
        )}
      </div>
      {isEmpty && emptyState ? <EmptyState {...emptyState} /> : children}
    </div>
  );
}

/* 6. DetailPage */
export interface DetailPageProps {
  title: string;
  description?: string;
  breadcrumb?: BreadcrumbItem[];
  actions?: React.ReactNode;
  tabs: TabItem[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
  tabVariant?: 'underline' | 'segmented';
  width?: 'page' | 'form';
}

export function DetailPage({
  title,
  description,
  breadcrumb,
  actions,
  tabs,
  activeTab,
  onTabChange,
  tabVariant = 'underline',
  width = 'page',
}: DetailPageProps) {
  return (
    <div className={`ui-page-container ui-page-container--${width}`}>
      <PageHeader
        title={title}
        description={description}
        breadcrumb={breadcrumb}
        actions={actions}
      />
      <Tabs
        variant={tabVariant}
        items={tabs}
        value={activeTab}
        onValueChange={onTabChange}
      />
    </div>
  );
}
