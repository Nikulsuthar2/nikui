import React from 'react';
import { Button, ButtonProps } from './Button';

export interface SplitButtonProps extends Omit<ButtonProps, 'children'> {
  label: string;
  onMainClick?: () => void;
  onTriggerClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  triggerIcon?: React.ReactNode;
}

export const SplitButton: React.FC<SplitButtonProps> = ({
  label,
  onMainClick,
  onTriggerClick,
  triggerIcon,
  variant = 'primary',
  size = 'md',
  designSystem = 'vibe',
  shape,
  pressPhysics,
  className = '',
  disabled,
  ...props
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const isM3 = designSystem === 'm3';
  const resolvedCornerStyle = shape || (isM3 ? 'pill' : 'rounded');

  const ArrowIcon = triggerIcon || (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="vibe-split-btn-arrow-svg"
      style={{ transform: 'translateY(1px)', transition: 'transform 0.3s var(--vibe-ease-soft)' }}
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );

  const designSystemClass = isM3 ? 'vibe-split-btn-m3' : 'vibe-split-btn-vibe';
  const openClass = isOpen ? 'vibe-split-btn-open' : '';

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsOpen(!isOpen);
    if (onTriggerClick) {
      onTriggerClick(event);
    }
  };

  return (
    <div className={`vibe-split-btn vibe-corner-${resolvedCornerStyle} ${designSystemClass} ${openClass} ${className}`.trim()}>
      <Button
        variant={variant}
        size={size}
        designSystem={designSystem}
        shape={resolvedCornerStyle}
        pressPhysics={pressPhysics}
        disabled={disabled}
        onClick={onMainClick}
        className="vibe-split-btn-main"
        {...props}
      >
        {label}
      </Button>
      <Button
        variant={variant}
        size={size}
        designSystem={designSystem}
        shape={resolvedCornerStyle}
        pressPhysics={pressPhysics}
        disabled={disabled}
        onClick={handleTriggerClick}
        className="vibe-split-btn-trigger"
        {...props}
      >
        {ArrowIcon}
      </Button>
    </div>
  );
};
