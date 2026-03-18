'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { humanizeSystemType } from '@/lib/format';
import { ManifestDocEntry } from '@/lib/types';

interface DocBrowserProps {
  docs: ManifestDocEntry[];
}

export function DocBrowser({ docs }: DocBrowserProps) {
  const [query, setQuery] = useState('');
  const [institution, setInstitution] = useState('All');
  const [mode, setMode] = useState<'all' | 'privacy-map' | 'hidden-risk'>('all');

  const institutions = useMemo(
    () => ['All', ...Array.from(new Set(docs.map((doc) => doc.institution))).sort()],
    [docs],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((doc) => {
      if (institution !== 'All' && doc.institution !== institution) return false;
      if (mode === 'privacy-map' && !doc.use_for_privacy_map) return false;
      if (mode === 'hidden-risk' && !doc.use_for_hidden_risk) return false;
      if (!q) return true;
      const haystack = [doc.title, doc.institution, doc.system_name, doc.system_type, doc.hero_role]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [docs, institution, mode, query]);

  return (
    <section className="browser-shell">
      <div className="browser-controls">
        <div>
          <label className="label">Search documents</label>
          <input
            className="input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="complaint, survey, sharing, social media..."
          />
        </div>
        <div>
          <label className="label">Institution</label>
          <select className="input" value={institution} onChange={(event) => setInstitution(event.target.value)}>
            {institutions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Mode</label>
          <select className="input" value={mode} onChange={(event) => setMode(event.target.value as typeof mode)}>
            <option value="all">All docs</option>
            <option value="privacy-map">Privacy Map available</option>
            <option value="hidden-risk">Risk comparison available</option>
          </select>
        </div>
      </div>

      <div className="doc-grid">
        {filtered.map((doc) => (
          <article key={doc.doc_id} className="doc-card">
            <div className="doc-card-top">
              <span className="badge badge-subtle">{doc.institution}</span>
              <span className="badge badge-subtle">{humanizeSystemType(doc.system_type)}</span>
            </div>
            <h3>{doc.title}</h3>
            <p className="doc-muted">{doc.system_name}</p>
            <p className="doc-copy">Category: {humanizeSystemType(doc.system_type)}</p>
            <div className="doc-actions">
              {doc.use_for_privacy_map ? (
                <Link className="button button-primary" href={`/privacy-map/${doc.doc_id}`}>
                  Open Privacy Map
                </Link>
              ) : null}
              {doc.use_for_hidden_risk ? (
                <Link className="button button-secondary" href={`/hidden-risk/${doc.doc_id}`}>
                  Open Risk Comparison
                </Link>
              ) : (
                <span className="badge badge-subtle">Privacy Map only</span>
              )}
            </div>
          </article>
        ))}
      </div>
      {!filtered.length ? <p className="empty-state">No documents match the current filters.</p> : null}
    </section>
  );
}
