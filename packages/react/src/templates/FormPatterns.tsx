import React from 'react';
import './AppShell.css';

export interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="ui-form-section">
      <div className="ui-form-section__header">
        <h3 className="ui-form-section__title">{title}</h3>
        {description && (
          <p className="ui-form-section__description">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="ui-form-row">{children}</div>;
}

export function FormActions({ children }: { children: React.ReactNode }) {
  return <div className="ui-form-actions">{children}</div>;
}
