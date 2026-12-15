import React, { useState } from 'react';
import {
  NavResponsive,
  TopBar,
  type NavItem,
  type NavSection,
  type TopBarProps,
} from '../composites/Navigation';
import './AppShell.css';

export interface AppShellProps {
  navigation: {
    sections: NavSection[];
    bottomItems: NavItem[];
    activeHref: string;
    onNavigate?: (href: string) => void;
    header?: React.ReactNode;
    footer?: React.ReactNode;
  };
  topBar: Omit<TopBarProps, 'onMenuClick'>;
  children: React.ReactNode;
}

export function AppShell({ navigation, topBar, children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="ui-appshell">
      <div className="ui-appshell__topbar">
        <TopBar {...topBar} onMenuClick={() => setDrawerOpen(true)} sticky={false} />
      </div>
      <div className="ui-appshell__body">
        <NavResponsive
          sections={navigation.sections}
          bottomItems={navigation.bottomItems}
          activeHref={navigation.activeHref}
          drawerOpen={drawerOpen}
          onDrawerOpenChange={setDrawerOpen}
          onNavigate={navigation.onNavigate}
          header={navigation.header}
          footer={navigation.footer}
        />
        <main className="ui-appshell__main">{children}</main>
      </div>
    </div>
  );
}
