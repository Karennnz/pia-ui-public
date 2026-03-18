import Link from 'next/link';
import { notFound } from 'next/navigation';

import { HiddenRiskView } from '@/components/hidden-risk-view';
import { getBundle, getDocs } from '@/lib/demo-data';
import { humanizeSystemType } from '@/lib/format';
import { withBasePath } from '@/lib/url';

interface HiddenRiskPageProps {
  params: Promise<{ docId: string }>;
}

export async function generateStaticParams() {
  const docs = await getDocs();
  return docs.filter((doc) => doc.use_for_hidden_risk).map((doc) => ({ docId: doc.doc_id }));
}

export default async function HiddenRiskPage({ params }: HiddenRiskPageProps) {
  const { docId } = await params;
  const bundle = await getBundle(docId);
  if (!bundle || !bundle.hidden_risk) notFound();

  const { metadata, manifest, summary, hidden_risk } = bundle;

  return (
    <div className="section-stack">
      <section className="page-header">
        <div>
          <div className="pill-row">
            <span className="badge badge-strong">Risk Comparison</span>
            <span className="badge badge-subtle">{metadata.institution}</span>
            <span className="badge badge-subtle">{humanizeSystemType(manifest.system_type)}</span>
          </div>
          <h1>{metadata.title}</h1>
          <p>{summary.summary}</p>
        </div>
        <div className="doc-actions">
          <Link className="button button-secondary" href={`/privacy-map/${docId}`}>
            Back to Privacy Map
          </Link>
          {metadata.document_url ? (
            <a className="button button-primary" href={withBasePath(metadata.document_url)} target="_blank" rel="noreferrer">
              Open original PDF
            </a>
          ) : null}
        </div>
      </section>

      {manifest.is_limitation_case ? (
        <section className="callout">
          <p className="field-label">About this comparison</p>
          <p>
            Qualtrics pairs a broad operational description with a relatively narrow stated risk section. This page
            makes it easier to see where the document's stated risks are more limited than the functions described
            elsewhere in the PIA.
          </p>
        </section>
      ) : null}

      <HiddenRiskView payload={hidden_risk} />
    </div>
  );
}
