import React, { useState } from 'react';

export interface NavbarLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  // Legacy / Basic slots
  brand?: React.ReactNode;
  links?: NavbarLink[];
  rightActions?: React.ReactNode;
  isAI?: boolean;

  // New High-Customization slots
  leftSection?: React.ReactNode;
  centerSection?: React.ReactNode;
  rightSection?: React.ReactNode;
  isGlassmorphic?: boolean;
  isSticky?: boolean;
  horizontalPadding?: string | number;
  designSystem?: 'vibe' | 'm3';
}

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  links = [],
  rightActions,
  isAI = false,
  leftSection,
  centerSection,
  rightSection,
  isGlassmorphic = false,
  isSticky = false,
  horizontalPadding,
  designSystem = 'vibe',
  className = '',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const baseClass = 'vibe-navbar';
  const aiClass = isAI ? 'vibe-navbar-ai' : '';
  const glassClass = isGlassmorphic ? 'vibe-navbar-glass' : '';
  const stickyClass = isSticky ? 'vibe-navbar-sticky' : '';
  const dsClass = designSystem === 'm3' ? 'vibe-navbar-m3' : 'vibe-navbar-vibe';
  
  // Combine all layout classes
  const combinedClasses = `${baseClass} vibe-navbar-three-slot ${aiClass} ${glassClass} ${stickyClass} ${dsClass} ${className}`.trim();

  // Resolve dynamic horizontal padding style
  const resolvePadding = () => {
    if (horizontalPadding === undefined || horizontalPadding === null) return {};
    const paddingVal = typeof horizontalPadding === 'number' ? `${horizontalPadding}px` : horizontalPadding;
    return {
      paddingLeft: paddingVal,
      paddingRight: paddingVal,
    };
  };

  // Build Slot contents with absolute backward compatibility fallback
  const renderLeft = () => {
    if (leftSection) return leftSection;
    if (brand) {
      return (
        <a href="/" className="vibe-brand">
          {typeof brand === 'string' ? (
            <span className={isAI ? 'vibe-brand-ai-text' : ''}>{brand}</span>
          ) : (
            brand
          )}
        </a>
      );
    }
    return null;
  };

  const renderCenter = () => {
    if (centerSection) return centerSection;
    if (links && links.length > 0) {
      return (
        <nav className="vibe-nav-links">
          {links.map((link, idx) => {
            const activeClass = link.active 
              ? `vibe-nav-link-active ${isAI ? 'vibe-nav-link-ai-active' : ''}` 
              : '';
            return (
              <a 
                key={idx} 
                href={link.href} 
                className={`vibe-nav-link ${activeClass}`.trim()}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      );
    }
    return null;
  };

  const renderRight = () => {
    if (rightSection) return rightSection;
    return rightActions ? <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>{rightActions}</div> : null;
  };

  return (
    <header className={combinedClasses} style={{ ...resolvePadding(), ...props.style }} {...props}>
      <div className="vibe-navbar-left-slot">
        {renderLeft()}
      </div>

      <div className="vibe-navbar-center-slot">
        {renderCenter()}
      </div>

      <div className="vibe-navbar-right-slot">
        {renderRight()}
        
        {/* Mobile Toggle Button - Decoupled and always rendered if links are present */}
        {links.length > 0 && (
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="vibe-navbar-toggle"
            aria-label="Toggle navigation menu"
          >
            <svg 
              width="22" 
              height="22" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              {isOpen ? (
                <line x1="18" y1="6" x2="6" y2="18" />
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Links Dropdown */}
      {isOpen && links.length > 0 && (
        <div 
          className="vibe-navbar-mobile-menu"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'var(--vibe-card)',
            borderBottom: '1px solid var(--vibe-border)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
            zIndex: 99
          }}
        >
          {links.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className={`vibe-nav-link ${link.active ? 'vibe-nav-link-active' : ''}`.trim()}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
