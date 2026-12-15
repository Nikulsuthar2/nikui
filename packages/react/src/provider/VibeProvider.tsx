import React, { createContext, useContext, useState } from 'react';
import { generateCSSVariables, VibeThemeTokens } from '@vibe-ui/theme';

export type VibeThemeMode = 'light' | 'dark' | 'ai';

export interface VibeContextProps {
  theme: VibeThemeMode;
  setTheme: (theme: VibeThemeMode) => void;
  customTokens: Partial<VibeThemeTokens>;
  setCustomTokens: (tokens: Partial<VibeThemeTokens>) => void;
  
  // Global design presets inherited by child primitives
  designSystem: 'vibe' | 'm3';
  shape?: 'pill' | 'rounded' | 'sharp';
  pressPhysics?: 'ripple' | 'translate' | 'scale' | 'none';
  stateLayer?: boolean;
}

export const VibeContext = createContext<VibeContextProps | undefined>(undefined);

export const VibeProvider: React.FC<{
  children: React.ReactNode;
  defaultTheme?: VibeThemeMode;
  initialCustomTokens?: Partial<VibeThemeTokens>;
  
  designSystem?: 'vibe' | 'm3';
  shape?: 'pill' | 'rounded' | 'sharp';
  pressPhysics?: 'ripple' | 'translate' | 'scale' | 'none';
  stateLayer?: boolean;
}> = ({ 
  children, 
  defaultTheme = 'light', 
  initialCustomTokens = {},
  designSystem = 'vibe',
  shape,
  pressPhysics,
  stateLayer
}) => {
  const [theme, setTheme] = React.useState<VibeThemeMode>(defaultTheme);
  const [customTokens, setCustomTokens] = React.useState<Partial<VibeThemeTokens>>(initialCustomTokens);

  // Synchronize internal theme state with any outer controlled defaultTheme prop changes
  React.useEffect(() => {
    setTheme(defaultTheme);
  }, [defaultTheme]);

  const variables = generateCSSVariables(theme, customTokens);

  return (
    <VibeContext.Provider value={{ 
      theme, 
      setTheme, 
      customTokens, 
      setCustomTokens,
      designSystem,
      shape,
      pressPhysics,
      stateLayer
    }}>
      <div 
        className="vibe-root-provider" 
        style={variables as React.CSSProperties}
      >
        {children}
      </div>
    </VibeContext.Provider>
  );
};

export const useVibeTheme = () => {
  const context = useContext(VibeContext);
  if (!context) {
    throw new Error('useVibeTheme must be used within a VibeProvider');
  }
  return context;
};
export type { VibeThemeTokens };
