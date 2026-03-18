import { HiddenRiskPayload } from '@/lib/types';
import { safeConfidence, titleCase } from '@/lib/format';

interface HiddenRiskViewProps {
  payload: HiddenRiskPayload;
}

function renderDecisionTreeValue(value: unknown) {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item, index) => (
          <li key={index}>{String(item)}</li>
        ))}
      </ul>
    );
  }

  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return (
      <>
        {'summary' in record ? <p>{String(record.summary ?? '-')}</p> : <p>{JSON.stringify(record)}</p>}
        {Array.isArray(record.evidence_spans) && record.evidence_spans.length ? (
          <details>
            <summary>Evidence spans</summary>
            <ul>
              {record.evidence_spans.map((span, idx) => (
                <li key={idx}>{String(span)}</li>
              ))}
            </ul>
          </details>
        ) : null}
      </>
    );
  }

  return <p>{String(value ?? '-')}</p>;
}

export function HiddenRiskView({ payload }: HiddenRiskViewProps) {
  const comparison = payload.comparison_summary ?? {};
  const decisionTree = payload.decision_tree_summary ?? {};

  return (
    <section className="risk-layout">
      <div className="risk-column">
        <div className="panel">
          <h2>1. Visible system summary</h2>
          <p>{payload.document_summary ?? '-'}</p>
        </div>
        <div className="panel">
          <h3>Structured summary</h3>
          <div className="summary-grid">
            {Object.entries(decisionTree).map(([key, value]) => (
              <div key={key} className="summary-card">
                <p className="field-label">{titleCase(key)}</p>
                {renderDecisionTreeValue(value)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="risk-column">
        <div className="panel">
          <h2>2. Risks inferred from visible sections</h2>
          <div className="risk-stack">
            {(payload.predicted_risks ?? []).map((risk, index) => (
              <div className="risk-card" key={`${risk.risk_category}-${index}`}>
                <div className="risk-card-head">
                  <strong>{titleCase(risk.risk_category)}</strong>
                  <span className="badge badge-subtle">Confidence {safeConfidence(risk.confidence)}</span>
                </div>
                <p>{risk.explanation ?? risk.why ?? '-'}</p>
                {risk.evidence_spans?.length ? (
                  <details>
                    <summary>Evidence spans</summary>
                    <ul>
                      {risk.evidence_spans.map((span, idx) => (
                        <li key={idx}>{span}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {(payload.predicted_mitigations ?? []).length ? (
          <div className="panel">
            <h3>Stated Mitigations</h3>
            <div className="risk-stack">
              {(payload.predicted_mitigations ?? []).map((item, index) => (
                <div className="mitigation-card" key={`${item.target_risk_category}-${index}`}>
                  <div className="risk-card-head">
                    <strong>{titleCase(item.target_risk_category)}</strong>
                    <span className="badge badge-subtle">{item.status ?? 'stated'}</span>
                  </div>
                  <p>{item.mitigation}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="risk-column">
        <div className="panel reveal-panel">
          <h2>3. Stated risk section</h2>
          <div className="pill-row">
            {(payload.official_hidden_risks ?? []).map((item) => (
              <span className="badge badge-strong" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="comparison-grid">
            <div>
              <p className="field-label">Matched</p>
              <div className="pill-row">
                {(comparison.matched ?? []).map((item) => (
                  <span key={item} className="badge badge-success">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="field-label">Only in stated section</p>
              <div className="pill-row">
                {(comparison.missed ?? []).map((item) => (
                  <span key={item} className="badge badge-warning">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="field-label">Only in inferred list</p>
              <div className="pill-row">
                {(comparison.unsupported ?? []).map((item) => (
                  <span key={item} className="badge badge-danger">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
