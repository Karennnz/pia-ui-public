import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'data', 'manifests', 'demo_doc_manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const missing = [];
for (const doc of manifest.docs) {
  for (const [key, relPath] of Object.entries(doc.paths)) {
    if (!relPath) continue;
    const absolute = path.join(root, relPath);
    if (!fs.existsSync(absolute)) {
      missing.push(`${doc.doc_id} :: ${key} :: ${relPath}`);
    }
  }
}

if (missing.length) {
  console.error('Missing demo data files:');
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`Demo data OK. Checked ${manifest.docs.length} document bundles.`);
