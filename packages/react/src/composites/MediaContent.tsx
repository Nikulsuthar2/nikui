import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../primitives/Button';
import { Skeleton } from '../primitives/ContentPrimitives';
import { AspectRatio } from '../primitives/Infrastructure';
import './MediaContent.css';

/* ==========================================================================
   CodeBlock
   ========================================================================== */

export interface CodeBlockProps {
  code: string;
  showLineNumbers?: boolean;
  className?: string;
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 5.5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.25 6.5 11.25 12.5 4.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CodeBlock({
  code,
  showLineNumbers = false,
  className = '',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`ui-codeblock ${className}`.trim()}>
      <div className="ui-codeblock__copy">
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={copied ? <CheckIcon /> : <CopyIcon />}
          aria-label="Copy code"
          onClick={handleCopy}
        />
      </div>
      <pre className="ui-codeblock__pre">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="ui-codeblock__line">
              {showLineNumbers && <span className="ui-codeblock__ln">{i + 1}</span>}
              <span>{line}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* ==========================================================================
   MediaImage
   ========================================================================== */

export interface MediaImageProps {
  src: string;
  alt: string;
  ratio?: '1:1' | '4:3' | '16:9' | '3:2';
  radius?: 'container' | 'control';
  className?: string;
}

export function MediaImage({
  src,
  alt,
  ratio = '16:9',
  radius = 'container',
  className = '',
}: MediaImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div className={`ui-media-frame ui-media-frame--${radius} ${className}`.trim()}>
      <AspectRatio ratio={ratio}>
        {status === 'loading' && <Skeleton variant="rect" width="100%" height="100%" />}
        {status === 'error' ? (
          <div className="ui-media-fallback">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="8.5" cy="10" r="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="m21 15-5-5-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {alt && <span>{alt}</span>}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            style={status === 'loading' ? { display: 'none' } : undefined}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
          />
        )}
      </AspectRatio>
    </div>
  );
}

/* ==========================================================================
   Prose
   ========================================================================== */

export function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`ui-prose ${className}`.trim()}>{children}</div>;
}

/* ==========================================================================
   Carousel
   ========================================================================== */

export interface CarouselProps {
  slides: React.ReactNode[];
  label?: string;
  autoPlay?: boolean;
  intervalMs?: number;
}

export function Carousel({
  slides,
  label = 'Featured slides',
  autoPlay = false,
  intervalMs = 4000,
}: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (idx: number) => {
    const clamped = (idx + slides.length) % slides.length;
    setActiveIndex(clamped);
    const vp = viewportRef.current;
    if (vp) {
      vp.scrollTo({ left: clamped * vp.clientWidth });
    }
  };

  useEffect(() => {
    if (!autoPlay || paused || slides.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      goTo(activeIndex + 1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [autoPlay, paused, activeIndex, intervalMs, slides.length]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="ui-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goTo(activeIndex + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goTo(activeIndex - 1);
        }
      }}
    >
      <div ref={viewportRef} className="ui-carousel__viewport" tabIndex={0}>
        {slides.map((slide, idx) => (
          <div
            key={idx}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${idx + 1} of ${slides.length}`}
            className="ui-carousel__slide"
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="ui-carousel__controls">
        <Button
          variant="ghost"
          size="sm"
          aria-label="Previous slide"
          onClick={() => goTo(activeIndex - 1)}
        >
          Previous
        </Button>
        <div className="ui-carousel__dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className="ui-carousel__dot"
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Next slide"
          onClick={() => goTo(activeIndex + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
