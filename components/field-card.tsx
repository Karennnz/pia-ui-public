import { ReactNode } from 'react';

interface FieldCardProps {
  label: string;
  status?: 'Explicitly stated' | 'Inferred from evidence' | 'Unclear / not stated' | string;
  children: ReactNode;
  evidence?: ReactNode;
}

export function FieldCard({ label, status = 'Explicitly stated', children, evidence }: FieldCardProps) {
  return (
    <article className="field-card">
      <div className="field-card-header">
        <p className="field-label">{label}</p>
        <span className="badge badge-status">{status}</span>
      </div>
      <div className="field-value">{children}</div>
      {evidence ? (
        <details className="evidence-details">
          <summary>Show supporting evidence</summary>
          <div className="evidence-stack">{evidence}</div>
        </details>
      ) : null}
    </article>
  );
}
