import { promises as fs } from 'node:fs';
import path from 'node:path';

import {
  DemoBundle,
  DemoManifest,
  EvidenceMap,
  HeroRole,
  HiddenRiskPayload,
  ManifestDocEntry,
  PrivacyMap,
  SourceMetadata,
  SummaryCard,
  VisualGraph,
} from '@/lib/types';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'data');
const MANIFEST_PATH = path.join(DATA_DIR, 'manifests', 'demo_doc_manifest.json');

async function readJsonFile<T>(filePath: string): Promise<T> {
  const content = await fs.readFile(filePath, 'utf8');
  return JSON.parse(content) as T;
}

async function readOptionalText(filePath?: string | null): Promise<string> {
  if (!filePath) return '';
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch {
    return '';
  }
}

function toAbsolute(relPath?: string | null): string {
  if (!relPath) return '';
  return path.join(ROOT, relPath);
}

export async function getManifest(): Promise<DemoManifest> {
  return readJsonFile<DemoManifest>(MANIFEST_PATH);
}

export async function getDocs(): Promise<ManifestDocEntry[]> {
  const manifest = await getManifest();
  return manifest.docs;
}

export async function getDocById(docId: string): Promise<ManifestDocEntry | null> {
  const docs = await getDocs();
  return docs.find((doc) => doc.doc_id === docId) ?? null;
}

export async function getBundle(docId: string): Promise<DemoBundle | null> {
  const doc = await getDocById(docId);
  if (!doc) return null;

  const metadata = await readJsonFile<SourceMetadata>(toAbsolute(doc.paths.metadata));
  const privacyMap = await readJsonFile<PrivacyMap>(toAbsolute(doc.paths.privacy_map));
  const evidence = await readJsonFile<EvidenceMap>(toAbsolute(doc.paths.evidence));
  const visualGraph = await readJsonFile<VisualGraph>(toAbsolute(doc.paths.visual_graph));
  const summary = await readJsonFile<SummaryCard>(toAbsolute(doc.paths.summary));
  const rawText = await readOptionalText(toAbsolute(doc.paths.raw_text));

  let hiddenRisk: HiddenRiskPayload | null = null;
  if (doc.paths.hidden_risk) {
    hiddenRisk = await readJsonFile<HiddenRiskPayload>(toAbsolute(doc.paths.hidden_risk));
  }

  return {
    manifest: doc,
    metadata,
    privacy_map: privacyMap,
    evidence,
    visual_graph: visualGraph,
    summary,
    raw_text: rawText,
    hidden_risk: hiddenRisk,
  };
}

export async function getFeaturedDocs(): Promise<ManifestDocEntry[]> {
  const docs = await getDocs();
  const roleOrder = ['intro', 'main', 'limitation', 'cross-template', 'healthcare', 'healthcare-risk'];
  const getRoleIndex = (role: HeroRole) => {
    const index = roleOrder.indexOf(String(role));
    return index === -1 ? roleOrder.length : index;
  };

  return [...docs].sort((a, b) => getRoleIndex(a.hero_role) - getRoleIndex(b.hero_role));
}

export async function getStats() {
  const docs = await getDocs();
  const institutions = new Set(docs.map((doc) => doc.institution));
  const hiddenRiskDocs = docs.filter((doc) => doc.use_for_hidden_risk);
  const limitationDocs = docs.filter((doc) => doc.is_limitation_case);

  return {
    docCount: docs.length,
    institutionCount: institutions.size,
    hiddenRiskCount: hiddenRiskDocs.length,
    limitationCount: limitationDocs.length,
  };
}
