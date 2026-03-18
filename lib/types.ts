export type HeroRole = 'intro' | 'main' | 'limitation' | 'cross-template' | string;

export interface ManifestDocEntry {
  doc_id: string;
  title: string;
  institution: string;
  system_name: string;
  hero_role: HeroRole;
  system_type: string;
  use_for_privacy_map: boolean;
  use_for_hidden_risk: boolean;
  is_limitation_case: boolean;
  paths: {
    root: string;
    metadata: string;
    privacy_map: string;
    evidence: string;
    visual_graph: string;
    summary: string;
    raw_text?: string | null;
    hidden_risk?: string | null;
  };
}

export interface DemoManifest {
  demo_name: string;
  generated_at: string;
  doc_count: number;
  docs: ManifestDocEntry[];
}

export interface EvidenceSpan {
  page?: number | string;
  quote: string;
  section?: string;
  certainty?: string;
}

export type EvidenceMap = Record<string, EvidenceSpan[]>;

export interface PrivacyMap {
  system_name?: string;
  system_purpose?: string;
  data_subjects?: string[];
  internal_actors?: string[];
  external_actors?: string[];
  data_categories?: string[];
  sensitive_data_present?: string;
  data_sources?: string[];
  sharing_present?: string;
  sharing_recipients?: string[];
  retention_present?: string;
  retention_text?: string;
  safeguards?: string[];
  notice_consent_redress?: string[];
  legal_authority?: string[];
  governance_roles?: string[];
  stated_privacy_risks?: string[];
  stated_mitigations?: string[];
  residual_concerns?: string[];
  [key: string]: unknown;
}

export interface VisualGraphNode {
  id: string;
  label: string;
  type: string;
}

export interface VisualGraphEdge {
  source: string;
  target: string;
  label: string;
}

export interface VisualGraph {
  nodes: VisualGraphNode[];
  edges: VisualGraphEdge[];
}

export interface SourceMetadata {
  doc_id: string;
  title: string;
  institution: string;
  repository_url?: string;
  document_url?: string;
  system_name?: string;
  annotation_status?: string;
  hero_role?: HeroRole;
  use_for_privacy_map?: boolean;
  use_for_hidden_risk?: boolean;
  is_limitation_case?: boolean;
}

export interface SummaryCard {
  doc_id: string;
  hero_role: HeroRole;
  summary: string;
}

export interface PredictedRisk {
  risk_category: string;
  explanation?: string;
  why?: string;
  evidence_spans?: string[];
  confidence?: number | string;
  status?: string;
}

export interface PredictedMitigation {
  target_risk_category: string;
  mitigation: string;
  evidence_spans?: string[];
  confidence?: number | string;
  status?: string;
}

export interface HiddenRiskPayload {
  doc_id: string;
  model?: string;
  prompt_condition?: string;
  document_summary?: string;
  decision_tree_summary?: Record<string, unknown>;
  predicted_risks?: PredictedRisk[];
  predicted_mitigations?: PredictedMitigation[];
  major_uncertainties?: string[];
  official_hidden_risks?: string[];
  comparison_summary?: {
    matched?: string[];
    missed?: string[];
    unsupported?: string[];
    partial?: string[];
  };
  is_limitation_case?: boolean;
}

export interface DemoBundle {
  manifest: ManifestDocEntry;
  metadata: SourceMetadata;
  privacy_map: PrivacyMap;
  evidence: EvidenceMap;
  visual_graph: VisualGraph;
  summary: SummaryCard;
  raw_text: string;
  hidden_risk: HiddenRiskPayload | null;
}
