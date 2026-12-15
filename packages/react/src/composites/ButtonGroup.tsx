import React from 'react';

export interface ButtonGroupProps {
  children: React.ReactNode;
  designSystem?: 'vibe' | 'm3';
  cornerStyle?: 'pill' | 'rounded' | 'sharp';
  className?: string;
  style?: React.CSSProperties;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  designSystem = 'vibe',
  cornerStyle,
  className = '',
  style,
}) => {
  const isM3 = designSystem === 'm3';
  const resolvedCornerStyle = cornerStyle || (isM3 ? 'pill' : 'rounded');

  const baseClass = 'vibe-btn-group';
  const cornerClass = `vibe-corner-${resolvedCornerStyle}`;
  const combinedClasses = `${baseClass} ${cornerClass} ${className}`.trim();

  // Inject the shared design system directly into all button children
  const childrenWithProps = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child as React.ReactElement<any>, {
        designSystem,
      });
    }
    return child;
  });

  return (
    <div className={combinedClasses} style={style}>
      {childrenWithProps}
    </div>
  );
};
