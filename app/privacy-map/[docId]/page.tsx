import Link from 'next/link';
import { notFound } from 'next/navigation';

import { EvidenceList } from '@/components/evidence-list';
import { FieldCard } from '@/components/field-card';
import { FlowBoard } from '@/components/flow-board';
import { PRIVACY_GROUPS } from '@/lib/constants';
import { getBundle, getDocs } from '@/lib/demo-data';
import { asArray, humanizeSystemType } from '@/lib/format';
import { withBasePath } from '@/lib/url';

interface PrivacyMapPageProps {
  params: Promise<{ docId: string }>;
}

function renderFieldValue(value: unknown) {
  if (Array.isArray(value)) {
    if (!value.length) return <span className="muted">-</span>;
    return (
      <ul>
        {value.map((item, index) => (
          <li key={index}>{String(item)}</li>
        ))}
      </ul>
    );
  }
  if (value === null || value === undefined || value === '') {
    return <span className="muted">-</span>;
  }
  return <p>{String(value)}</p>;
}

export async function generateStaticParams() {
  const docs = await getDocs();
  return docs.filter((doc) => doc.use_for_privacy_map).map((doc) => ({ docId: doc.doc_id }));
}

export default async function PrivacyMapPage({ params }: PrivacyMapPageProps) {
  const { docId } = await params;
  const bundle = await getBundle(docId);
  if (!bundle) notFound();

  const { metadata, privacy_map, evidence, visual_graph, summary, manifest } = bundle;

  return (
    <div className="section-stack">
      <section className="page-header">
        <div>
          <div className="pill-row">
            <span className="badge badge-strong">Privacy Map</span>
            <span className="badge badge-subtle">{metadata.institution}</span>
            <span className="badge badge-subtle">{humanizeSystemType(manifest.system_type)}</span>
          </div>
          <h1>{metadata.title}</h1>
          <p>{summary.summary}</p>
        </div>
        <div className="doc-actions">
          {manifest.use_for_hidden_risk ? (
            <Link className="button button-secondary" href={`/hidden-risk/${docId}`}>
              Open Risk Comparison
            </Link>
          ) : null}
          {metadata.document_url ? (
            <a className="button button-primary" href={withBasePath(metadata.document_url)} target="_blank" rel="noreferrer">
              Open original PDF
            </a>
          ) : null}
        </div>
      </section>

      {manifest.hero_role === 'healthcare' ? (
        <section className="callout">
          <p className="field-label">About this document</p>
          <p>
            This document focuses on beneficiary-authorized sharing of Medicare claims data with third-party
            applications. It highlights consent, revocation, API access boundaries, and the safeguards CMS describes
            for handling sensitive health information.
          </p>
        </section>
      ) : null}

      {manifest.hero_role === 'healthcare-risk' ? (
        <section className="callout">
          <p className="field-label">About this document</p>
          <p>
            This document uses explicit <strong>Potential Risk</strong> and <strong>Mitigation</strong> sections for
            Facebook advertising and tracking technologies. It is a clear reference for user notice, opt-out controls,
            aggregated reporting, and the privacy concerns CMS identifies for third-party advertising tools.
          </p>
        </section>
      ) : null}

      <section className="summary-panel">
        <div className="metric-card">
          <p>Data categories</p>
          <strong>{asArray(privacy_map.data_categories).length}</strong>
        </div>
        <div className="metric-card">
          <p>Recipients</p>
          <strong>{asArray(privacy_map.sharing_recipients).length}</strong>
        </div>
        <div className="metric-card">
          <p>Risk labels</p>
          <strong>{asArray(privacy_map.stated_privacy_risks).length}</strong>
        </div>
        <div className="metric-card">
          <p>Safeguards</p>
          <strong>{asArray(privacy_map.safeguards).length}</strong>
        </div>
      </section>

      {PRIVACY_GROUPS.map((group) => (
        <section className="section-block" key={group.title}>
          <h2>{group.title}</h2>
          <div className="field-grid">
            {group.fields.map((field) => {
              const value = privacy_map[field.key];
              const evidenceKey = field.key.replace('stated_', '');
              const evidenceItems = evidence[field.key] ?? evidence[evidenceKey] ?? [];
              return (
                <FieldCard key={field.key} label={field.label} evidence={<EvidenceList items={evidenceItems} />}>
                  {renderFieldValue(value)}
                </FieldCard>
              );
            })}
          </div>
        </section>
      ))}

      <section className="section-block">
        <h2>Privacy flow view</h2>
        <p className="muted">This view summarizes the main privacy-related entities and relationships described in the document.</p>
        <FlowBoard graph={visual_graph} />
      </section>
    </div>
  );
}
