import React, { useState } from 'react';
import { useVibeTheme, Button } from '@vibe-ui/react';

interface SidebarConfigProps {
  chosenDesignSystem: 'vibe' | 'm3';
  setChosenDesignSystem: React.Dispatch<React.SetStateAction<'vibe' | 'm3'>>;
  cornerOverride: 'default' | 'pill' | 'rounded' | 'sharp';
  setCornerOverride: React.Dispatch<React.SetStateAction<'default' | 'pill' | 'rounded' | 'sharp'>>;
  effectOverride: 'default' | 'ripple' | 'translate' | 'scale' | 'none';
  setEffectOverride: React.Dispatch<React.SetStateAction<'default' | 'ripple' | 'translate' | 'scale' | 'none'>>;
  stateLayerOverride: 'default' | 'enabled' | 'disabled';
  setStateLayerOverride: React.Dispatch<React.SetStateAction<'default' | 'enabled' | 'disabled'>>;
}

export const SidebarConfig: React.FC<SidebarConfigProps> = ({
  chosenDesignSystem,
  setChosenDesignSystem,
  cornerOverride,
  setCornerOverride,
  effectOverride,
  setEffectOverride,
  stateLayerOverride,
  setStateLayerOverride,
}) => {
  const { theme, customTokens, setCustomTokens } = useVibeTheme();

  // Local controller states for HSL sliders
  const [hue, setHue] = useState(260);
  const [chroma, setChroma] = useState(0);
  const [radiusVal, setRadiusVal] = useState(8);

  const handleHueChange = (val: number) => {
    setHue(val);
    updateTokens(val, chroma, radiusVal);
  };

  const handleChromaChange = (val: number) => {
    setChroma(val);
    updateTokens(hue, val, radiusVal);
  };

  const handleRadiusChange = (val: number) => {
    setRadiusVal(val);
    updateTokens(hue, chroma, val);
  };

  // Keep tokens beautifully coordinated and contrast-safe when the active theme mode changes
  React.useEffect(() => {
    updateTokens(hue, chroma, radiusVal);
  }, [theme]);

  const updateTokens = (h: number, c: number, r: number) => {
    const radiusStr = `${r}px`;
    
    let primary = '';
    let primaryForeground = '';
    let secondary = '';
    let secondaryForeground = '';
    let muted = '';
    let border = '';
    let card = '';

    // Smoothly transition lightness & colors based on slider chroma (c)
    // When saturation is 0 (monochrome/grayscale mode), it yields pristine black & white defaults!
    const saturationRatio = Math.min(1, c / 0.22);

    if (theme === 'dark') {
      // Dark Mode dynamic scaling
      const primaryL = 1.0 - (0.15 * saturationRatio); // Pure 1.0 (white) when c=0, 0.85 when c=0.22
      primary = `${primaryL} ${c * 0.85} ${h}`;
      primaryForeground = `0.05 0 ${h}`; // Crisp pitch-dark text for readability
      
      const secondaryL = 0.20 - (0.02 * saturationRatio); // Slate-charcoal
      secondary = `${secondaryL} ${c * 0.25} ${h}`;
      secondaryForeground = `${0.88 + 0.04 * saturationRatio} ${c * 0.2} ${h}`;
      
      muted = `0.15 ${c * 0.1} ${h}`;
      border = `${0.22 + 0.04 * saturationRatio} ${c * 0.15} ${h}`;
      card = `0.15 ${c * 0.1} ${h}`;
    } else if (theme === 'ai') {
      // Stable signature cosmic cybernetic colors (hue and saturation sliders have no effect in AI mode!)
      primary = `0.65 0.26 295`;
      primaryForeground = `1.0 0 0`;
      secondary = `rgba(255, 255, 255, 0.05)`;
      secondaryForeground = `0.9 0.02 265`;
      muted = `rgba(255, 255, 255, 0.03)`;
      border = `rgba(255, 255, 255, 0.08)`;
      card = `rgba(10, 8, 22, 0.5)`;
    } else {
      // Light Mode dynamic scaling
      const primaryL = 0.0 + (0.45 * saturationRatio); // Pure 0.0 (black) when c=0, 0.45 when c=0.22
      primary = `${primaryL} ${c * 1.1} ${h}`;
      primaryForeground = `0.98 0 ${h}`; // Pure white contrast text
      
      const secondaryL = 0.96 - (0.02 * saturationRatio); // Soft slate gray to lavender tonal
      secondary = `${secondaryL} ${c * 0.18} ${h}`;
      secondaryForeground = `${0.25 - 0.03 * saturationRatio} ${c * 1.0} ${h}`;
      
      muted = `0.97 ${c * 0.08} ${h}`;
      border = `${0.92 - 0.02 * saturationRatio} ${c * 0.12} ${h}`;
      card = `1.0 0 ${h}`;
    }

    setCustomTokens({
      ...customTokens,
      primary,
      primaryForeground,
      secondary,
      secondaryForeground,
      muted,
      border,
      card,
      ring: primary,
    });
    
    // Bind the global border radius variable on root
    document.documentElement.style.setProperty('--vibe-radius', radiusStr);
  };

  return (
    <div className="playground-right-sidebar" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 20px 0', letterSpacing: '-0.02em', color: 'var(--vibe-foreground)' }}>
        🧪 VIBEUI DESIGN LAB
      </h2>

      {/* 1. Style Preset (Vibe vs M3) */}
      <div style={{ marginBottom: '24px' }}>
        <h3 className="config-label" style={{ marginBottom: '10px' }}>STYLE PRESET (DESIGN NAME)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <Button
            variant={chosenDesignSystem === 'vibe' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChosenDesignSystem('vibe')}
            style={{ fontSize: '12px', fontWeight: 700 }}
          >
            Vibe Standard
          </Button>
          <Button
            variant={chosenDesignSystem === 'm3' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChosenDesignSystem('m3')}
            style={{ fontSize: '12px', fontWeight: 700 }}
          >
            Material 3
          </Button>
        </div>
        <span style={{ fontSize: '11px', color: 'var(--vibe-muted-foreground)', display: 'block', marginTop: '6px', lineHeight: '1.3' }}>
          ℹ️ Presets define default shapes (Rounded for Vibe, Pill for M3) but styling configurations are completely interchangeable!
        </span>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--vibe-border)', margin: '0 0 20px 0' }} />

      {/* 2. Shape / Geometry Override */}
      <div style={{ marginBottom: '20px' }}>
        <h3 className="config-label" style={{ marginBottom: '8px' }}>CORNER GEOMETRY</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
          {(['default', 'pill', 'rounded', 'sharp'] as const).map((opt) => (
            <Button
              key={opt}
              variant={cornerOverride === opt ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setCornerOverride(opt)}
              style={{ fontSize: '11px', textTransform: 'capitalize' }}
            >
              {opt === 'default' ? 'Preset Default' : opt}
            </Button>
          ))}
        </div>
      </div>

      {/* 3. Micro-Interaction Dynamic Click Override */}
      <div style={{ marginBottom: '20px' }}>
        <h3 className="config-label" style={{ marginBottom: '8px' }}>ACTIVE PRESS PHYSICS</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
          {(['default', 'ripple', 'translate', 'scale', 'none'] as const).map((opt) => (
            <Button
              key={opt}
              variant={effectOverride === opt ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setEffectOverride(opt)}
              style={{ fontSize: '11px', textTransform: 'capitalize' }}
            >
              {opt === 'default' ? 'Preset Default' : opt}
            </Button>
          ))}
        </div>
      </div>

      {/* 4. State Layer Overlay Override */}
      <div style={{ marginBottom: '24px' }}>
        <h3 className="config-label" style={{ marginBottom: '8px' }}>STATE HOVER OVERLAY</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
          {(['default', 'enabled', 'disabled'] as const).map((opt) => (
            <Button
              key={opt}
              variant={stateLayerOverride === opt ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setStateLayerOverride(opt)}
              style={{ fontSize: '10px', textTransform: 'capitalize', padding: '4px' }}
            >
              {opt === 'default' ? 'Default' : opt}
            </Button>
          ))}
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--vibe-border)', margin: '0 0 20px 0' }} />

      {/* 5. Dynamic OKLCH Color Sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <div className="config-label-row">
            <span className="config-label">PRIMARY HUE</span>
            <span className="config-value">{hue}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={hue}
            onChange={(e) => handleHueChange(parseInt(e.target.value))}
            className="playground-input-range"
          />
        </div>

        <div>
          <div className="config-label-row">
            <span className="config-label">COLOR SATURATION</span>
            <span className="config-value">{Math.round(chroma * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={chroma * 100}
            onChange={(e) => handleChromaChange(parseFloat(e.target.value) / 100)}
            className="playground-input-range"
          />
        </div>


      </div>

      <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
        <h4 className="config-label" style={{ marginBottom: '8px' }}>ACTIVE PALETTE</h4>
        <div className="color-swatch-row">
          <div className="color-swatch" style={{ backgroundColor: 'var(--vibe-primary)' }} />
          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--vibe-foreground)' }}>Primary HSL/OKLCH</span>
        </div>
        <div className="color-swatch-row">
          <div className="color-swatch" style={{ backgroundColor: 'var(--vibe-accent)' }} />
          <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--vibe-foreground)' }}>Accent / AI HSL</span>
        </div>
      </div>
    </div>
  );
};
