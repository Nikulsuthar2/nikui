import React, { useId, useState } from 'react';
import { ErrorText, HelperText } from './Primitives';
import type { InputRadius, InputSize } from './Input';
import './Input.css';
import './TagInput.css';

export interface TagInputProps {
  label: string;
  tags?: string[];
  defaultTags?: string[];
  onTagsChange?: (tags: string[]) => void;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  disabled?: boolean;
  size?: InputSize;
  radius?: InputRadius;
  id?: string;
  className?: string;
}

function CloseSmallIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TagInput({
  label,
  tags,
  defaultTags = [],
  onTagsChange,
  placeholder = 'Add tag and press Enter',
  helperText,
  error = false,
  errorText,
  disabled = false,
  size = 'md',
  radius,
  id,
  className = '',
}: TagInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const isControlled = tags !== undefined;
  const [internalTags, setInternalTags] = useState<string[]>(defaultTags);
  const currentTags = isControlled ? tags : internalTags;
  const [draft, setDraft] = useState('');

  const updateTags = (next: string[]) => {
    if (!isControlled) setInternalTags(next);
    onTagsChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim().replace(/,$/, '');
    if (!clean || currentTags.includes(clean)) {
      setDraft('');
      return;
    }
    updateTags([...currentTags, clean]);
    setDraft('');
  };

  const removeTag = (tag: string) => {
    if (disabled) return;
    updateTags(currentTags.filter((t) => t !== tag));
  };

  const describedBy = error && errorText ? errorId : helperText ? helperId : undefined;

  return (
    <div
      className={`ui-input-field ui-input-field--${size} ${className}`.trim()}
      data-disabled={disabled ? 'true' : undefined}
      data-error={error ? 'true' : undefined}
      data-radius={radius}
    >
      <label htmlFor={inputId} className="ui-input-label">
        {label}
      </label>

      <div className="ui-input-control-wrap ui-taginput-wrap">
        {currentTags.map((tag) => (
          <span key={tag} className="ui-tag-chip">
            <span>{tag}</span>
            {!disabled && (
              <button
                type="button"
                className="ui-tag-chip__remove"
                aria-label={`Remove ${tag}`}
                onClick={() => removeTag(tag)}
              >
                <CloseSmallIcon />
              </button>
            )}
          </span>
        ))}
        <input
          id={inputId}
          type="text"
          className="ui-taginput-input"
          value={draft}
          placeholder={currentTags.length === 0 ? placeholder : ''}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag(draft);
            } else if (e.key === 'Backspace' && draft === '' && currentTags.length > 0) {
              removeTag(currentTags[currentTags.length - 1]);
            }
          }}
        />
      </div>

      {error && errorText ? (
        <ErrorText id={errorId}>{errorText}</ErrorText>
      ) : helperText ? (
        <HelperText id={helperId}>{helperText}</HelperText>
      ) : null}
    </div>
  );
}
