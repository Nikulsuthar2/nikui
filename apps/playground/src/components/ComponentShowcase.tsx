import React, { useState } from 'react';
import { 
  Button, 
  Input, 
  Checkbox, 
  Switch, 
  Radio, 
  Badge, 
  Tabs, 
  Modal,
  SplitButton,
  ButtonGroup,
  AdaptiveNavigation,
  Navbar,
  AppBar,
  useVibeTheme 
} from '@vibe-ui/react';

interface ComponentShowcaseProps {
  activeComponent: string;
  chosenDesignSystem: 'vibe' | 'm3';
  cornerOverride: 'default' | 'pill' | 'rounded' | 'sharp';
  effectOverride: 'default' | 'ripple' | 'translate' | 'scale' | 'none';
  stateLayerOverride: 'default' | 'enabled' | 'disabled';
}

export const ComponentShowcase: React.FC<ComponentShowcaseProps> = ({
  activeComponent,
  chosenDesignSystem,
  cornerOverride,
  effectOverride,
  stateLayerOverride,
}) => {
  const { theme, setTheme } = useVibeTheme();
  const isAI = theme === 'ai';

  // State management for testing interactive widgets
  const [checkboxVal, setCheckboxVal] = useState(true);
  const [switchVal, setSwitchVal] = useState(true);
  const [radioVal, setRadioVal] = useState('one');
  const [modalOpen, setModalOpen] = useState(false);
  const [inputText, setInputText] = useState('Dynamic Custom Content');
  const [activeTabId, setActiveTabId] = useState('home');

  // State management for customizable NavBar & M3 Top AppBar
  const [isHeaderGlass, setIsHeaderGlass] = useState(true);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [appBarVariant, setAppBarVariant] = useState<'center-aligned' | 'small' | 'medium' | 'large'>('small');
  const [navbarPadding, setNavbarPadding] = useState(24);
  const [navbarPreset, setNavbarPreset] = useState<'brand-links' | 'custom-slots'>('brand-links');

  // Inline lightweight SVG icons for testing
  const ArrowLeft = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
  
  const ArrowRight = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );

  const SearchIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const menuIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );

  const searchIconAppBar = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const moreIconAppBar = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  );

  // Dynamic overrides resolver
  const resolvedShape = cornerOverride !== 'default' ? cornerOverride : undefined;
  const resolvedPressPhysics = effectOverride !== 'default' ? effectOverride : undefined;
  const resolvedStateLayer = stateLayerOverride !== 'default' ? (stateLayerOverride === 'enabled') : undefined;

  // Clipboard helper
  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Rendering logic mapper
  const renderComponentPage = () => {
    switch (activeComponent) {
      case 'button':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Button Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Trigger immediate actions, submit forms, or open interactive dialogs. Offers extensive styling variations, HSL color dynamic integration, custom physics, loading configurations, and Google-inspired Material 3 Expressive motion presets.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Button } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Button } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">API Properties</h3>
            <div className="playground-doc-table-container">
              <table className="playground-doc-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="prop-badge-name">variant</span></td>
                    <td><span className="prop-badge-type">'primary' | 'secondary' | 'outline' | 'ghost' | 'elevated' | 'dashed' | 'link' | 'ai'</span></td>
                    <td><code>'primary'</code></td>
                    <td>Visual style representation. Supports premium glassmorphic vibe gradients, outlines, and Material 3 tonal or elevated configurations.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">size</span></td>
                    <td><span className="prop-badge-type">'xs' | 'sm' | 'md' | 'lg' | 'xl'</span></td>
                    <td><code>'md'</code></td>
                    <td>Vertical height and padding scale matching standard interfaces.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">isLoading</span></td>
                    <td><span className="prop-badge-type">boolean</span></td>
                    <td><code>false</code></td>
                    <td>Switches action to loading state and displays loading spinner.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">icon</span></td>
                    <td><span className="prop-badge-type">ReactNode</span></td>
                    <td><code>undefined</code></td>
                    <td>Helper icon element rendered inside the action container.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">iconPlacement</span></td>
                    <td><span className="prop-badge-type">'left' | 'right'</span></td>
                    <td><code>'left'</code></td>
                    <td>Specifies leading or trailing position relative to button text labels.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">designSystem</span></td>
                    <td><span className="prop-badge-type">'vibe' | 'm3'</span></td>
                    <td><code>'vibe'</code></td>
                    <td>Toggles between Vibe high-contrast gloss overlays and Material 3 flat expressive motion properties.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">shape</span></td>
                    <td><span className="prop-badge-type">'pill' | 'rounded' | 'sharp'</span></td>
                    <td><code>designSystem default</code></td>
                    <td>Overrides default geometry. <code>m3</code> defaults to <code>'pill'</code>, while <code>vibe</code> defaults to <code>'rounded'</code>.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">pressPhysics</span></td>
                    <td><span className="prop-badge-type">'ripple' | 'translate' | 'scale' | 'none'</span></td>
                    <td><code>designSystem default</code></td>
                    <td>Specifies dynamic touch click feedback. <code>m3</code> defaults to <code>'ripple'</code>, while <code>vibe</code> defaults to <code>'translate'</code>.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">colorSettings</span></td>
                    <td><span className="prop-badge-type">[number, number] | string</span></td>
                    <td><code>undefined</code></td>
                    <td>Component-specific color customizer. Accepts an array of <code>[hue, saturation]</code> (e.g. <code>[120, 80]</code>) or a comma-separated string (e.g. <code>"120, 80%"</code>) to directly style this element.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Custom live examples blocks */}
            <h3 className="config-label" style={{ marginTop: '36px' }}>1. Style Variants Showcase</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--vibe-muted-foreground)', marginBottom: '12px' }}>
              Explore Filled (Primary), Tonal (Secondary), Elevated, Outlined, Text (Ghost), Dashed, Link, and AI glow variants.
            </p>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="primary">Filled (Primary)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="secondary">Tonal (Secondary)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="elevated">Elevated</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="outline">Outlined</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="ghost">Text (Ghost)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="dashed">Dashed</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="link">Link</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="ai">AI Cosmic</Button>
            </div>

            <h3 className="config-label" style={{ marginTop: '36px' }}>2. Sizes Showcase</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--vibe-muted-foreground)', marginBottom: '12px' }}>
              Sizes scale beautifully from Extra Small (XS) to Extra Large (XL) matching ergonomic design tokens.
            </p>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} size="xs">Extra Small (XS)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} size="sm">Small (SM)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} size="md">Medium (MD)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} size="lg">Large (LG)</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} size="xl">Extra Large (XL)</Button>
            </div>

            <h3 className="config-label" style={{ marginTop: '36px' }}>3. Icon Placements</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--vibe-muted-foreground)', marginBottom: '12px' }}>
              Attach premium vector indicators placed relative to text labels using the single <code>icon</code> property.
            </p>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="primary" icon={searchIconAppBar} iconPlacement="left">Search Resources</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="secondary" icon={searchIconAppBar} iconPlacement="right">Search Resources</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="outline" icon={searchIconAppBar} />
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="ghost" icon={moreIconAppBar} />
            </div>

            <h3 className="config-label" style={{ marginTop: '36px' }}>4. Loading & Disabled States</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--vibe-muted-foreground)', marginBottom: '12px' }}>
              Loading overlays disable button clicks and display standard rotating spinners with high-end transition effects.
            </p>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} isLoading>Primary Active</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="secondary" isLoading>Tonal Active</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} variant="outline" isLoading>Outline Active</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} disabled>Disabled Button</Button>
            </div>

            <h3 className="config-label" style={{ marginTop: '36px' }}>5. Direct colorSettings Overrides</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--vibe-muted-foreground)', marginBottom: '12px' }}>
              Style individual components directly by passing custom <code>colorSettings</code> values. These override any dynamic customizer or global base settings.
            </p>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} colorSettings={[120, 0.2]} variant="primary">Forest Green [120, 20%]</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} colorSettings="28, 85%" variant="primary">Tangerine Orange "28, 85%"</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} colorSettings={[340, 0.18]} variant="secondary">Rose Pink [340, 18%]</Button>
              <Button designSystem={chosenDesignSystem} shape={resolvedShape} pressPhysics={resolvedPressPhysics} stateLayer={resolvedStateLayer} colorSettings="200, 10%" variant="outline">Steel Blue "200, 10%"</Button>
            </div>
          </div>
        );

      case 'input':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Input Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Standard text entry field supporting floating labels, alert helper text, error boundaries, and custom prefix/suffix icons.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Input } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Input } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">API Properties</h3>
            <div className="playground-doc-table-container">
              <table className="playground-doc-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="prop-badge-name">label</span></td>
                    <td><span className="prop-badge-type">string</span></td>
                    <td><code>undefined</code></td>
                    <td>Top-floating visual label text.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">error</span></td>
                    <td><span className="prop-badge-type">string</span></td>
                    <td><code>undefined</code></td>
                    <td>Red outline border alert and details text.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">helperText</span></td>
                    <td><span className="prop-badge-type">string</span></td>
                    <td><code>undefined</code></td>
                    <td>Informational hint text rendered below the container.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Input 
                designSystem={chosenDesignSystem}
                label="Dynamic Content Binding" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)} 
                helperText="Watch this text bind instantly to inputs below!"
              />
              <Input 
                designSystem={chosenDesignSystem}
                label="Search Prefix Icon" 
                leftIcon={SearchIcon}
                placeholder="Search resources..."
              />
              <Input 
                designSystem={chosenDesignSystem}
                label="Error Warning Validation" 
                error="Secure password requires at least 8 characters."
                placeholder="password123"
                type="password"
              />
            </div>
          </div>
        );

      case 'checkbox':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Checkbox Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Standard binary select box with highly polished animations, dynamic color overlays, and corner overrides.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Checkbox } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Checkbox } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">API Properties</h3>
            <div className="playground-doc-table-container">
              <table className="playground-doc-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="prop-badge-name">checked</span></td>
                    <td><span className="prop-badge-type">boolean</span></td>
                    <td><code>false</code></td>
                    <td>Checked boolean state selector.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">label</span></td>
                    <td><span className="prop-badge-type">string</span></td>
                    <td><code>undefined</code></td>
                    <td>Side-aligned text details.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Checkbox 
                designSystem={chosenDesignSystem}
                checked={checkboxVal} 
                onChange={(e) => setCheckboxVal(e.target.checked)} 
                label={`Interactive Checkbox Status: ${checkboxVal ? 'ACTIVE' : 'INACTIVE'}`}
              />
              <Checkbox designSystem={chosenDesignSystem} checked={true} label="Pre-selected Item" />
              <Checkbox designSystem={chosenDesignSystem} checked={false} label="Disabled Choice" disabled />
            </div>
          </div>
        );

      case 'switch':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Switch Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Sleek iOS and Material 3 inspired toggle slider carrying smooth spring translation animations.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Switch } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Switch } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">API Properties</h3>
            <div className="playground-doc-table-container">
              <table className="playground-doc-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="prop-badge-name">checked</span></td>
                    <td><span className="prop-badge-type">boolean</span></td>
                    <td><code>false</code></td>
                    <td>Toggle slider state.</td>
                  </tr>
                  <tr>
                    <td><span className="prop-badge-name">onChange</span></td>
                    <td><span className="prop-badge-type">function</span></td>
                    <td><code>undefined</code></td>
                    <td>Trigger event on state flip.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Switch designSystem={chosenDesignSystem} checked={switchVal} onChange={setSwitchVal} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Interactive State: {switchVal ? 'ON' : 'OFF'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Switch designSystem={chosenDesignSystem} checked={true} disabled />
                <span style={{ fontSize: '0.9rem', color: 'var(--vibe-muted-foreground)' }}>Disabled Active Switch</span>
              </div>
            </div>
          </div>
        );

      case 'radio':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Radio Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Choose a single choice from mutually exclusive parameters containing polished center ring checkmarks.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Radio } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Radio } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Radio 
                designSystem={chosenDesignSystem}
                checked={radioVal === 'one'} 
                onChange={() => setRadioVal('one')} 
                label="Standard Parameter A" 
              />
              <Radio 
                designSystem={chosenDesignSystem}
                checked={radioVal === 'two'} 
                onChange={() => setRadioVal('two')} 
                label="Standard Parameter B" 
              />
              <Radio 
                designSystem={chosenDesignSystem}
                checked={radioVal === 'three'} 
                onChange={() => setRadioVal('three')} 
                label="Standard Parameter C" 
              />
            </div>
          </div>
        );

      case 'badge':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Badge Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Small visual indicator blocks for displaying dynamic alerts, numeric counts, or glow metadata tags.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Badge } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Badge } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <Badge variant="primary">Primary Tag</Badge>
              <Badge variant="secondary">Secondary Info</Badge>
              <Badge variant="outline">Outline Badge</Badge>
              <Badge variant="ai" isPulse={true}>AI Engine Breathing</Badge>
            </div>
          </div>
        );

      case 'splitbutton':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Split Button</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Dual-action buttons cleanly combining core triggers with arrow-controlled secondary options.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { SplitButton } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { SplitButton } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '8px' }}>Vibe Split Button (Pill and Rounded Geometry with Separator border radius):</span>
                <SplitButton 
                  designSystem="vibe" 
                  label="Publish Artifact" 
                  onClick={() => alert('Publish trigger clicked!')}
                  onArrowClick={() => alert('Menu choices active!')}
                />
              </div>
              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '8px' }}>Material 3 Top split button variant with Arrow micro-interaction:</span>
                <SplitButton 
                  designSystem="m3" 
                  label="Update Schema" 
                  onClick={() => alert('Schema click!')}
                  onArrowClick={() => alert('Choices active!')}
                />
              </div>
            </div>
          </div>
        );

      case 'buttongroup':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Button Group</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Group adjacent visual buttons cleanly while handling custom outer borders and integrated inner boundaries.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { ButtonGroup } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { ButtonGroup } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px' }}>
              <ButtonGroup>
                <Button variant="secondary" onClick={() => alert('Left clicked!')}>Workspace Left</Button>
                <Button variant="secondary" onClick={() => alert('Center clicked!')}>Workspace Center</Button>
                <Button variant="secondary" onClick={() => alert('Right clicked!')}>Workspace Right</Button>
              </ButtonGroup>
            </div>
          </div>
        );

      case 'navbar':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Navbar Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Top screen header slots with three columns, custom responsive mobile toggle burger drawers, and premium blur glassmorphic overlays.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Navbar } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Navbar } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '8px' }}>
                <Button variant={isHeaderGlass ? 'primary' : 'outline'} size="sm" onClick={() => setIsHeaderGlass(!isHeaderGlass)}>Toggle Glassmorphic</Button>
                <Button variant={isHeaderSticky ? 'primary' : 'outline'} size="sm" onClick={() => setIsHeaderSticky(!isHeaderSticky)}>Toggle Sticky Header</Button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Padding:</span>
                  <input type="range" min="8" max="64" value={navbarPadding} onChange={(e) => setNavbarPadding(parseInt(e.target.value))} />
                  <span style={{ fontSize: '0.8rem', fontFamily: 'monospace' }}>{navbarPadding}px</span>
                </div>
              </div>

              <Navbar 
                brand="VibeUI Header"
                isGlassmorphic={isHeaderGlass}
                isSticky={isHeaderSticky}
                horizontalPadding={navbarPadding}
                links={[
                  { label: 'Sandbox', href: '#', active: true },
                  { label: 'Document', href: '#' },
                  { label: 'Reference API', href: '#' }
                ]}
                rightActions={
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="primary" size="sm">Get Started</Button>
                  </div>
                }
              />
            </div>
          </div>
        );

      case 'appbar':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>AppBar Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Material Top Top AppBar top-headers complying with Expressive sizes: small, center-aligned, medium, and prominent large scales.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { AppBar } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { AppBar } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(['center-aligned', 'small', 'medium', 'large'] as const).map((variant) => (
                  <Button 
                    key={variant} 
                    variant={appBarVariant === variant ? 'primary' : 'outline'} 
                    size="sm"
                    onClick={() => setAppBarVariant(variant)}
                  >
                    {variant}
                  </Button>
                ))}
              </div>

              <AppBar 
                title="AppBar prominent page header" 
                variant={appBarVariant} 
                navigationIcon={menuIcon}
                actions={
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="ghost" size="sm" icon={searchIconAppBar} />
                    <Button variant="ghost" size="sm" icon={moreIconAppBar} />
                  </div>
                }
              />
            </div>
          </div>
        );

      case 'sidebar':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Sidebar Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Responsive index sidebar panel for full site layouts, carrying neat HSL active link outlines.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Sidebar } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Sidebar } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '240px', backgroundColor: 'var(--vibe-card)', border: '1px solid var(--vibe-border)', padding: '16px', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--vibe-muted-foreground)', letterSpacing: '0.08em' }}>NAVIGATION SCHEMAS</span>
                <div className="playground-nav-item playground-nav-item-active">Active Schema</div>
                <div className="playground-nav-item">Documentation</div>
                <div className="playground-nav-item">Settings Settings</div>
              </div>
            </div>
          </div>
        );

      case 'tabs':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Tabs Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Organize multiple adjacent visual document sub-views cleanly inside neat horizontal tab switches.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Tabs } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Tabs } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px' }}>
              <Tabs 
                activeTab={activeTabId} 
                onChange={setActiveTabId}
                tabs={[
                  { id: 'home', label: 'Primary Panel', content: <div style={{ padding: '12px 0', fontWeight: 600 }}>Active primary tab viewport container.</div> },
                  { id: 'settings', label: 'Security Details', content: <div style={{ padding: '12px 0', color: 'var(--vibe-accent)' }}>Active settings tab viewport container.</div> },
                  { id: 'schema', label: 'JSON Schema config', content: <pre style={{ padding: '8px', background: 'rgba(0,0,0,0.05)', borderRadius: '4px' }}>{`{ "schema": "vibe-ui" }`}</pre> }
                ]}
              />
            </div>
          </div>
        );

      case 'modal':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Modal Component</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Premium glassmorphic overlaid focus blocks with responsive transitions and viewport scale animation locks.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { Modal } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { Modal } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase & Customization</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px' }}>
              <Button variant="primary" onClick={() => setModalOpen(true)}>Trigger Overlaid Modal Dialog</Button>

              <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="VibeUI Schema Modal">
                <p style={{ fontSize: '0.9rem', color: 'var(--vibe-foreground)', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  This interactive dialog complies cleanly with dynamic hue coordinators and active overlays!
                </p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>Dismiss</Button>
                  <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>Accept Changes</Button>
                </div>
              </Modal>
            </div>
          </div>
        );

      case 'adaptivenavigation':
        return (
          <div>
            <h1 className="playground-nav-heading" style={{ fontSize: '2.2rem', margin: '0 0 8px 0', color: 'var(--vibe-foreground)' }}>Adaptive Navigation</h1>
            <p style={{ color: 'var(--vibe-muted-foreground)', fontSize: '1rem', margin: '0 0 24px 0', lineHeight: 1.5 }}>
              Smart structural navbar converting to tab bars or bottom slide docks when the viewport gets squeezed.
            </p>

            <h3 className="config-label">Import Statement</h3>
            <div className="code-block-pre">
              <div className="code-block-header">
                <span className="code-block-title">typescript</span>
                <button className="code-copy-btn" onClick={() => handleCopyCode("import { AdaptiveNavigation } from '@vibe-ui/react';")}>Copy</button>
              </div>
              <code>{`import { AdaptiveNavigation } from '@vibe-ui/react';`}</code>
            </div>

            <h3 className="config-label">Live Showcase</h3>
            <div style={{ backgroundColor: 'oklch(from var(--vibe-secondary) l c h / 0.2)', padding: '24px', borderRadius: '12px', border: '1px solid var(--vibe-border)', marginTop: '12px' }}>
              <div style={{ width: '100%', maxWidth: '380px', border: '1px solid var(--vibe-border)', borderRadius: '12px', padding: '16px', background: 'var(--vibe-card)' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--vibe-muted-foreground)', display: 'block', marginBottom: '8px' }}>SIMULATING MOBILE MOBILE LAYOUT:</span>
                <AdaptiveNavigation 
                  brand="VibeApp"
                  links={[
                    { label: 'Feed', href: '#feed' },
                    { label: 'Explore', href: '#explore' },
                    { label: 'Security', href: '#security' }
                  ]}
                />
              </div>
            </div>
          </div>
        );

      default:
        return <div>Select a component from the Left index panel.</div>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {renderComponentPage()}
    </div>
  );
};
