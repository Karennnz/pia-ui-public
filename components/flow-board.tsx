import { VisualGraph } from '@/lib/types';

const COLUMN_ORDER = ['subject', 'data', 'system', 'recipient', 'safeguard', 'external_actor', 'internal_actor'];

const COLUMN_LABELS: Record<string, string> = {
  subject: 'Subjects',
  data: 'Data',
  system: 'System',
  recipient: 'Recipients',
  safeguard: 'Safeguards',
  external_actor: 'External actors',
  internal_actor: 'Internal actors',
};

interface FlowBoardProps {
  graph: VisualGraph;
}

export function FlowBoard({ graph }: FlowBoardProps) {
  const grouped = COLUMN_ORDER.map((type) => ({
    type,
    label: COLUMN_LABELS[type] ?? type,
    nodes: graph.nodes.filter((node) => node.type === type),
  })).filter((group) => group.nodes.length > 0);

  return (
    <section className="flow-shell">
      <div className="flow-grid">
        {grouped.map((group) => (
          <div key={group.type} className="flow-column">
            <h3>{group.label}</h3>
            {group.nodes.map((node) => (
              <div className={`flow-node flow-node-${group.type}`} key={node.id}>
                {node.label}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flow-links">
        <h3>Observed flow relations</h3>
        <ul>
          {graph.edges.map((edge, index) => {
            const source = graph.nodes.find((node) => node.id === edge.source)?.label ?? edge.source;
            const target = graph.nodes.find((node) => node.id === edge.target)?.label ?? edge.target;
            return (
              <li key={`${edge.source}-${edge.target}-${index}`}>
                <strong>{source}</strong> → <strong>{target}</strong>
                <span className="muted"> · {edge.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
