import React, { useState } from 'react';
import { useVibeTheme } from '@vibe-ui/react';
import { generateCSSVariables } from '@vibe-ui/theme';

export const CodeExport: React.FC = () => {
  const { theme, customTokens } = useVibeTheme();
  const [activeSubTab, setActiveSubTab] = useState<'css' | 'tailwind' | 'react' | 'native'>('css');

  const activeVars = generateCSSVariables(theme, customTokens);
  
  const cssCode = `:root {
${Object.entries(activeVars)
  .map(([key, val]) => `  ${key}: ${val};`)
  .join('\n')}
}`;

  const tailwindCode = `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        vibe: {
          background: 'var(--vibe-background)',
          foreground: 'var(--vibe-foreground)',
          primary: 'var(--vibe-primary)',
          secondary: 'var(--vibe-secondary)',
          accent: 'var(--vibe-accent)',
          destructive: 'var(--vibe-destructive)',
          border: 'var(--vibe-border)',
        }
      },
      borderRadius: {
        vibe: 'var(--vibe-radius)',
      },
      fontFamily: {
        sans: ['var(--vibe-font-sans)', 'sans-serif'],
        mono: ['var(--vibe-font-mono)', 'monospace'],
      }
    }
  },
  plugins: [],
}`;

  const reactCode = `import { VibeProvider, Card, Button } from '@vibe-ui/react';
import '@vibe-ui/react/dist/index.css';

export default function Page() {
  return (
    <VibeProvider defaultTheme="${theme}">
      <Card 
        title="Dynamic spotlight"
        isAI={${theme === 'ai'}}
      >
        <Button variant="primary">Launch Application</Button>
      </Card>
    </VibeProvider>
  );
}`;

  const nativeCode = `import { VibeNativeProvider, Card, Button } from '@vibe-ui/native';

export default function MobileApp() {
  return (
    <VibeNativeProvider defaultTheme="${theme}">
      <Card 
        title="Dynamic mobile panel"
        isAI={${theme === 'ai'}}
      >
        <Button variant="primary">Launch App</Button>
      </Card>
    </VibeNativeProvider>
  );
}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Code copied to clipboard! 🚀');
  };

  const getActiveCode = () => {
    switch (activeSubTab) {
      case 'css': return cssCode;
      case 'tailwind': return tailwindCode;
      case 'react': return reactCode;
      case 'native': return nativeCode;
    }
  };

  return (
    <div style={{ marginTop: '24px' }}>
      <h2 className="vibe-text-h2" style={{ marginBottom: '16px', borderBottom: '1px solid var(--vibe-border)', paddingBottom: '12px', color: 'var(--vibe-foreground)' }}>
        3. Real-Time Theme Export & Code Integration
      </h2>

      {/* Selector Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {[
          { id: 'css', label: 'Theme CSS' },
          { id: 'tailwind', label: 'Tailwind Integration' },
          { id: 'react', label: 'React Web JSX' },
          { id: 'native', label: 'React Native Code' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`vibe-btn vibe-btn-sm ${activeSubTab === tab.id ? 'vibe-btn-primary' : 'vibe-btn-secondary'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code Display Area */}
      <div className="code-block-pre">
        <div className="code-block-header">
          <span className="code-block-title">{activeSubTab} code block</span>
          <button 
            onClick={() => copyToClipboard(getActiveCode())}
            className="code-copy-btn"
          >
            Copy Code
          </button>
        </div>
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
          <code>{getActiveCode()}</code>
        </pre>
      </div>
    </div>
  );
};
