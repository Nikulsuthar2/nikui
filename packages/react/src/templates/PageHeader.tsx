import React from 'react';
import './AppShell.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumb?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
}: PageHeaderProps) {
  return (
    <div className="ui-page-header">
      <div className="ui-page-header__left">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="ui-page-header__breadcrumb">
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={item.label}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                {item.href || item.onClick ? (
                  <a
                    href={item.href ?? '#'}
                    className="ui-page-header__crumb-link"
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      }
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <span>{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h2 className="ui-page-header__title">{title}</h2>
        {description && (
          <p className="ui-page-header__description">{description}</p>
        )}
      </div>
      {actions && <div className="ui-page-header__actions">{actions}</div>}
    </div>
  );
}
