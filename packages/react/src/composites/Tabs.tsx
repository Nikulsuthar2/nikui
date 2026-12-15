import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Badge } from '../primitives/Badge';
import './Tabs.css';

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
  count?: number;
  content?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'underline' | 'segmented';
  size?: 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  variant = 'underline',
  size = 'md',
  fullWidth = false,
  className = '',
}: TabsProps) {
  const baseId = useId();
  const isControlled = value !== undefined;
  const firstEnabled = items.find((item) => !item.disabled)?.value ?? items[0]?.value ?? '';
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
  const activeValue = isControlled ? value : internalValue;

  const listRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const [segmentedVars, setSegmentedVars] = useState<{ x: number; w: number }>({
    x: 0,
    w: 0,
  });

  const measureIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeValue];
    if (!activeEl) return;

    if (variant === 'segmented') {
      setSegmentedVars({
        x: activeEl.offsetLeft,
        w: activeEl.offsetWidth,
      });
      return;
    }

    if (orientation === 'horizontal') {
      setIndicatorStyle({
        width: `${activeEl.offsetWidth}px`,
        transform: `translateX(${activeEl.offsetLeft}px)`,
      });
    } else {
      setIndicatorStyle({
        height: `${activeEl.offsetHeight}px`,
        transform: `translateY(${activeEl.offsetTop}px)`,
      });
    }
  }, [activeValue, orientation, variant]);

  useEffect(() => {
    measureIndicator();
  }, [measureIndicator, items, fullWidth, size]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measureIndicator());
    observer.observe(listEl);
    Object.values(tabRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [measureIndicator, items]);

  const selectTab = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  const enabledItems = items.filter((item) => !item.disabled);
  const resolvedOrientation = variant === 'segmented' ? 'horizontal' : orientation;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentVal: string) => {
    const idx = enabledItems.findIndex((i) => i.value === currentVal);
    if (idx === -1) return;

    const prevKey = resolvedOrientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const nextKey = resolvedOrientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';

    let target: TabItem | undefined;
    if (event.key === nextKey) {
      target = enabledItems[(idx + 1) % enabledItems.length];
    } else if (event.key === prevKey) {
      target = enabledItems[(idx - 1 + enabledItems.length) % enabledItems.length];
    } else if (event.key === 'Home') {
      target = enabledItems[0];
    } else if (event.key === 'End') {
      target = enabledItems[enabledItems.length - 1];
    }

    if (target) {
      event.preventDefault();
      selectTab(target.value);
      tabRefs.current[target.value]?.focus();
    }
  };

  const activeItem = items.find((i) => i.value === activeValue);
  const isSegmented = variant === 'segmented';

  return (
    <div
      className={`ui-tabs ${
        !isSegmented && orientation === 'vertical' ? 'ui-tabs--vertical' : ''
      } ${className}`.trim()}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-orientation={resolvedOrientation}
        className={
          isSegmented
            ? `ui-tabs-track ${fullWidth ? 'ui-tabs-track--full' : ''}`.trim()
            : 'ui-tabs-list'
        }
        style={
          isSegmented
            ? ({
                '--indicator-x': `${segmentedVars.x}px`,
                '--indicator-w': `${segmentedVars.w}px`,
              } as React.CSSProperties)
            : undefined
        }
      >
        {isSegmented && (
          <span className="ui-tabs-segmented-indicator" aria-hidden="true" />
        )}
        {items.map((item) => {
          const isSelected = item.value === activeValue;
          const tabId = `${baseId}-tab-${item.value}`;
          const panelId = `${baseId}-panel-${item.value}`;
          return (
            <button
              key={item.value}
              ref={(el) => {
                tabRefs.current[item.value] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              disabled={item.disabled}
              tabIndex={isSelected ? 0 : -1}
              className={`ui-tab ${
                isSegmented
                  ? `ui-tab--segmented ui-tab--segmented-${size}`
                  : ''
              }`.trim()}
              onClick={() => !item.disabled && selectTab(item.value)}
              onKeyDown={(e) => handleKeyDown(e, item.value)}
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <Badge variant="neutral">{item.count}</Badge>
              )}
            </button>
          );
        })}
        {!isSegmented && (
          <span className="ui-tabs-indicator" style={indicatorStyle} aria-hidden="true" />
        )}
      </div>

      {activeItem && activeItem.content !== undefined && (
        <div
          id={`${baseId}-panel-${activeItem.value}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.value}`}
          tabIndex={0}
          className="ui-tab-panel"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
