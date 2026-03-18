import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="callout">
      <p className="field-label">Not found</p>
      <h1>This page could not be found.</h1>
      <p className="muted">
        The requested document is not available in this collection. Return to the home page and choose another item.
      </p>
      <div className="doc-actions" style={{ marginTop: '1rem' }}>
        <Link className="button button-primary" href="/">
          Back to home
        </Link>
      </div>
    </div>
  );
}
