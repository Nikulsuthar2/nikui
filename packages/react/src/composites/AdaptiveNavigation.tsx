import React, { useState, useEffect } from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface AdaptiveNavigationProps {
  items: NavItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
  designSystem?: 'vibe' | 'm3';
}

export const AdaptiveNavigation: React.FC<AdaptiveNavigationProps> = ({
  items,
  activeId,
  onChange,
  className = '',
  style,
  designSystem = 'vibe',
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial evaluation
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerClass = isMobile ? 'vibe-bottom-nav-bar' : 'vibe-side-nav-rail';
  const combinedClasses = `vibe-adaptive-nav ${containerClass} ${className}`.trim();

  return (
    <div className={combinedClasses} style={style}>
      {items.map((item) => {
        const isActive = item.id === activeId;
        const itemClass = `vibe-nav-item ${isActive ? 'vibe-nav-item-active' : ''}`.trim();

        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={itemClass}
            title={item.label}
          >
            <div className="vibe-nav-indicator">
              {item.icon}
            </div>
            <span className="vibe-nav-label">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
