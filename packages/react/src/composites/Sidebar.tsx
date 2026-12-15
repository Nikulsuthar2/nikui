import React from 'react';

export interface SidebarItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
}

export interface SidebarGroup {
  title?: string;
  items: SidebarItem[];
}

export interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  groups?: SidebarGroup[];
  footer?: React.ReactNode;
  isAI?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  groups = [],
  footer,
  isAI = false,
  className = '',
  ...props
}) => {
  const baseClass = 'vibe-sidebar-container';
  const aiClass = isAI ? 'vibe-sidebar-ai' : '';
  const combinedClasses = `${baseClass} ${aiClass} ${className}`.trim();

  return (
    <aside className={combinedClasses} {...props}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {groups.map((group, groupIdx) => (
          <div key={groupIdx} className="vibe-sidebar-group">
            {group.title && (
              <div className="vibe-sidebar-group-title">{group.title}</div>
            )}
            
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {group.items.map((item, itemIdx) => {
                const activeClass = item.active ? 'vibe-sidebar-item-active' : '';
                return (
                  <a
                    key={itemIdx}
                    href={item.href}
                    className={`vibe-sidebar-item ${activeClass}`.trim()}
                  >
                    {item.icon && <span style={{ display: 'flex' }}>{item.icon}</span>}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {footer && (
        <div 
          style={{ 
            borderTop: '1px solid var(--vibe-border)', 
            paddingTop: '16px', 
            marginTop: '16px' 
          }}
        >
          {footer}
        </div>
      )}
    </aside>
  );
};
