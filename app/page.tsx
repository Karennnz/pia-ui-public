import Link from 'next/link';

import { DocBrowser } from '@/components/doc-browser';
import { getFeaturedDocs, getStats } from '@/lib/demo-data';

export default async function HomePage() {
  const docs = await getFeaturedDocs();
  const stats = await getStats();

  return (
    <div className="section-stack">
      <section className="hero">
        <div className="hero-card">
          <div className="pill-row">
            <span className="badge badge-strong">Public PIAs</span>
            <span className="badge badge-subtle">Source-linked evidence</span>
            <span className="badge badge-subtle">Local content library</span>
          </div>
          <h1>Explore public privacy impact assessments</h1>
          <p>
            Browse privacy maps, review the evidence behind each field, and compare visible system descriptions with
            stated risk sections where available. The collection includes CFPB, OPM, and CMS examples across social
            media, complaints, financial administration, healthcare APIs, and advertising.
          </p>
          <div className="doc-actions" style={{ marginTop: '1rem' }}>
            <Link className="button button-primary" href="/privacy-map/PIA-PILOT-001">
              Open Social Media Privacy Map
            </Link>
            <Link className="button button-secondary" href="/hidden-risk/PIA-PILOT-005">
              Open CRS Risk Comparison
            </Link>
            <Link className="button button-secondary" href="/privacy-map/PIA-HEALTH-001">
              Open Blue Button Privacy Map
            </Link>
            <Link className="button button-secondary" href="/privacy-map/PIA-HEALTH-002">
              Open Facebook Ads Privacy Map
            </Link>
          </div>
        </div>
        <div className="hero-side">
          <div className="hero-card">
            <p className="field-label">What You Can Explore</p>
            <p>
              Privacy Map pages organize purpose, data subjects, data categories, sharing, retention, safeguards, and
              supporting evidence from each document.
            </p>
          </div>
          <div className="hero-card">
            <p className="field-label">Featured Pages</p>
            <p>
              Start with <strong>Social Media</strong> for a concise example, then open <strong>CRS</strong> for a fuller
              operational workflow. The <strong>Blue Button API</strong> and <strong>Facebook Ads</strong> pages add
              healthcare API and advertising use cases.
            </p>
          </div>
        </div>
      </section>

      <section className="metric-grid">
        <div className="metric-card">
          <p>Documents</p>
          <strong>{stats.docCount}</strong>
        </div>
        <div className="metric-card">
          <p>Institutions</p>
          <strong>{stats.institutionCount}</strong>
        </div>
        <div className="metric-card">
          <p>Risk comparison pages</p>
          <strong>{stats.hiddenRiskCount}</strong>
        </div>
        <div className="metric-card">
          <p>Focused comparison cases</p>
          <strong>{stats.limitationCount}</strong>
        </div>
      </section>

      <section className="callout">
        <div className="page-header">
          <div>
            <h2>Browse documents</h2>
            <p>
              All document content is included in the repository, so the site can be viewed locally without sign-in, a
              database, or external API access.
            </p>
          </div>
        </div>
        <DocBrowser docs={docs} />
      </section>
    </div>
  );
}
