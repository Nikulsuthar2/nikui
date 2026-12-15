import React, { useEffect } from 'react';

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  isAI?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  children,
  isOpen,
  onClose,
  title,
  isAI = false,
  className = '',
  ...props
}) => {
  // Listen for Escape key to close the modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const overlayClass = `vibe-modal-overlay ${isAI ? 'vibe-modal-overlay-ai' : ''}`.trim();
  const contentClass = `vibe-modal-content ${isAI ? 'vibe-modal-ai-content' : ''} ${className}`.trim();

  return (
    <div className={overlayClass} onClick={onClose}>
      <div 
        className={contentClass} 
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        {...props}
      >
        <button 
          onClick={onClose} 
          className="vibe-modal-close"
          aria-label="Close modal dialog"
        >
          <svg 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {title && (
          <div style={{ marginBottom: '16px', paddingRight: '24px' }}>
            <h2 className="vibe-text-h2" style={{ margin: 0 }}>{title}</h2>
          </div>
        )}

        <div className="vibe-modal-body">
          {children}
        </div>
      </div>
    </div>
  );
};
