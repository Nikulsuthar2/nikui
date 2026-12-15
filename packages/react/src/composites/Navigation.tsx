import React from 'react';
import { Badge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { Dialog } from './Dialog';
import './Navigation.css';

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: string | number;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface TopBarAction {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

export interface TopBarProps {
  title: string;
  back?: { href?: string; onClick?: () => void };
  logo?: React.ReactNode;
  onMenuClick?: () => void;
  actions?: TopBarAction[];
  primaryAction?: { label: string; onClick?: () => void };
  sticky?: boolean;
  className?: string;
}

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5 5.5 8l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TopBar({
  title,
  back,
  logo,
  onMenuClick,
  actions = [],
  primaryAction,
  sticky = true,
  className = '',
}: TopBarProps) {
  return (
    <header
      className={`ui-topbar ${sticky ? 'ui-topbar--sticky' : ''} ${className}`.trim()}
    >
      <div className="ui-topbar__left">
        {onMenuClick && (
          <span className="ui-topbar__menu-btn">
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<MenuIcon />}
              aria-label="Open navigation menu"
              onClick={onMenuClick}
            />
          </span>
        )}
        {back && (
          <Button
            variant="ghost"
            size="sm"
            leadingIcon={<BackIcon />}
            aria-label="Back"
            onClick={back.onClick}
          />
        )}
        {logo}
        <h1 className="ui-topbar__title">{title}</h1>
      </div>

      <div className="ui-topbar__right">
        {actions.slice(0, 3).map((action) => (
          <Button
            key={action.label}
            variant="ghost"
            size="sm"
            leadingIcon={action.icon}
            aria-label={action.label}
            onClick={action.onClick}
          />
        ))}
        {primaryAction && (
          <Button variant="primary" size="sm" onClick={primaryAction.onClick}>
            {primaryAction.label}
          </Button>
        )}
      </div>
    </header>
  );
}

export interface BottomNavProps {
  items: NavItem[];
  activeHref: string;
  maxItems?: number;
  onNavigate?: (href: string) => void;
  className?: string;
}

export function BottomNav({
  items,
  activeHref,
  maxItems = 5,
  onNavigate,
  className = '',
}: BottomNavProps) {
  const visibleItems = items.slice(0, maxItems);
  return (
    <nav aria-label="Bottom navigation" className={`ui-bottomnav ${className}`.trim()}>
      {visibleItems.map((item) => {
        const isCurrent = item.href === activeHref;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={isCurrent ? 'page' : undefined}
            className="ui-bottomnav__item"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(item.href);
              }
            }}
          >
            <span className="ui-bottomnav__icon-wrap">
              {item.icon}
              {item.badge !== undefined && (
                <span className="ui-bottomnav__badge">
                  <Badge variant="accent">{item.badge}</Badge>
                </span>
              )}
            </span>
            <span className="ui-bottomnav__label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export interface NavRailProps {
  items: NavItem[];
  activeHref: string;
  onNavigate?: (href: string) => void;
  className?: string;
}

export function NavRail({
  items,
  activeHref,
  onNavigate,
  className = '',
}: NavRailProps) {
  return (
    <nav aria-label="Primary navigation" className={`ui-navrail ${className}`.trim()}>
      {items.map((item) => {
        const isCurrent = item.href === activeHref;
        return (
          <a
            key={item.href}
            href={item.href}
            title={item.label}
            aria-current={isCurrent ? 'page' : undefined}
            className="ui-navrail__item"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(item.href);
              }
            }}
          >
            {item.icon}
            <span className="ui-navrail__label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export interface SideNavProps {
  sections: NavSection[];
  activeHref: string;
  collapsed?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onNavigate?: (href: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function SideNav({
  sections,
  activeHref,
  collapsed = false,
  header,
  footer,
  onNavigate,
  ariaLabel = 'Sidebar navigation',
  className = '',
}: SideNavProps) {
  if (collapsed) {
    const flatItems = sections.flatMap((s) => s.items);
    return (
      <NavRail
        items={flatItems}
        activeHref={activeHref}
        onNavigate={onNavigate}
        className={className}
      />
    );
  }

  return (
    <nav aria-label={ariaLabel} className={`ui-sidenav ${className}`.trim()}>
      {header && <div>{header}</div>}
      <div className="ui-sidenav__sections">
        {sections.slice(0, 3).map((section) => (
          <div key={section.title} className="ui-sidenav__section">
            <h2 className="ui-sidenav__section-title">{section.title}</h2>
            {section.items.map((item) => {
              const isCurrent = item.href === activeHref;
              return (
                <React.Fragment key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className="ui-sidenav__item"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(item.href);
                      }
                    }}
                  >
                    <span className="ui-sidenav__item-left">
                      {item.icon}
                      <span className="ui-sidenav__item-label">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <Badge variant="neutral">{item.badge}</Badge>
                    )}
                  </a>
                  {item.children?.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      aria-current={child.href === activeHref ? 'page' : undefined}
                      className="ui-sidenav__item ui-sidenav__item--nested"
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(child.href);
                        }
                      }}
                    >
                      <span className="ui-sidenav__item-left">
                        {child.icon}
                        <span className="ui-sidenav__item-label">{child.label}</span>
                      </span>
                      {child.badge !== undefined && (
                        <Badge variant="neutral">{child.badge}</Badge>
                      )}
                    </a>
                  ))}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>
      {footer && <div>{footer}</div>}
    </nav>
  );
}

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  children: React.ReactNode;
}

export function Drawer({
  open,
  onOpenChange,
  title = 'Navigation',
  children,
}: DrawerProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      variant="sheet"
      side="left"
      title={title}
      className="ui-drawer-panel"
    >
      {children}
    </Dialog>
  );
}

export interface NavResponsiveProps {
  sections: NavSection[];
  bottomItems: NavItem[];
  activeHref: string;
  drawerOpen: boolean;
  onDrawerOpenChange: (open: boolean) => void;
  onNavigate?: (href: string) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export function NavResponsive({
  sections,
  bottomItems,
  activeHref,
  drawerOpen,
  onDrawerOpenChange,
  onNavigate,
  header,
  footer,
}: NavResponsiveProps) {
  const handleNav = (href: string) => {
    onNavigate?.(href);
    onDrawerOpenChange(false);
  };

  return (
    <>
      <div className="ui-nav-desktop">
        <SideNav
          sections={sections}
          activeHref={activeHref}
          onNavigate={handleNav}
          header={header}
          footer={footer}
        />
      </div>
      <div className="ui-nav-rail">
        <NavRail
          items={bottomItems}
          activeHref={activeHref}
          onNavigate={handleNav}
        />
      </div>
      <div className="ui-nav-mobile">
        <BottomNav
          items={bottomItems}
          activeHref={activeHref}
          onNavigate={handleNav}
        />
      </div>
      <Drawer open={drawerOpen} onOpenChange={onDrawerOpenChange} title="Acme Workspace">
        <SideNav
          sections={sections}
          activeHref={activeHref}
          onNavigate={handleNav}
          header={header}
          footer={footer}
        />
      </Drawer>
    </>
  );
}
