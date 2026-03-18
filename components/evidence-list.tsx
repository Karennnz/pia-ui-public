import { EvidenceSpan } from '@/lib/types';

interface EvidenceListProps {
  items: EvidenceSpan[];
}

export function EvidenceList({ items }: EvidenceListProps) {
  if (!items?.length) {
    return <p className="muted small">No evidence span stored for this field yet.</p>;
  }

  return (
    <div className="evidence-stack">
      {items.map((item, index) => (
        <div className="evidence-card" key={`${item.page}-${index}`}>
          <div className="evidence-meta">
            <span>Page {item.page ?? '-'}</span>
            {item.section ? <span>{item.section}</span> : null}
          </div>
          <p>{item.quote}</p>
        </div>
      ))}
    </div>
  );
}
