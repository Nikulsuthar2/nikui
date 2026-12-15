import React from 'react';

export interface AppBarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title?: React.ReactNode;
  navigationIcon?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: 'center-aligned' | 'small' | 'medium' | 'large';
  isGlassmorphic?: boolean;
  isSticky?: boolean;
  designSystem?: 'vibe' | 'm3';
}

export const AppBar: React.FC<AppBarProps> = ({
  title,
  navigationIcon,
  actions,
  variant = 'small',
  isGlassmorphic = false,
  isSticky = false,
  designSystem = 'm3',
  className = '',
  ...props
}) => {
  const baseClass = 'vibe-appbar';
  const variantClass = `vibe-appbar-${variant}`;
  const glassClass = isGlassmorphic ? 'vibe-appbar-glass' : '';
  const stickyClass = isSticky ? 'vibe-appbar-sticky' : '';
  const dsClass = designSystem === 'm3' ? 'vibe-appbar-m3' : 'vibe-appbar-vibe';

  const combinedClasses = `${baseClass} ${variantClass} ${glassClass} ${stickyClass} ${dsClass} ${className}`.trim();

  // M3 Top AppBar layout details:
  // - center-aligned & small: single flex row
  // - medium & large: two rows (top bar with nav icon/actions, bottom area with title)
  const isStacked = variant === 'medium' || variant === 'large';

  return (
    <header className={combinedClasses} {...props}>
      {!isStacked ? (
        // Single-row layout (small, center-aligned)
        <div className="vibe-appbar-row">
          {navigationIcon && (
            <div className="vibe-appbar-nav-icon">
              {navigationIcon}
            </div>
          )}
          
          <div className={`vibe-appbar-title vibe-appbar-title-${variant}`}>
            {typeof title === 'string' ? <span>{title}</span> : title}
          </div>

          {actions && (
            <div className="vibe-appbar-actions">
              {actions}
            </div>
          )}
        </div>
      ) : (
        // Stacked layout (medium, large)
        <>
          <div className="vibe-appbar-row">
            {navigationIcon && (
              <div className="vibe-appbar-nav-icon">
                {navigationIcon}
              </div>
            )}
            
            <div className="vibe-appbar-actions-spacer" />

            {actions && (
              <div className="vibe-appbar-actions">
                {actions}
              </div>
            )}
          </div>
          
          <div className="vibe-appbar-bottom-row">
            <div className={`vibe-appbar-title vibe-appbar-title-${variant}`}>
              {typeof title === 'string' ? <h2>{title}</h2> : title}
            </div>
          </div>
        </>
      )}
    </header>
  );
};
