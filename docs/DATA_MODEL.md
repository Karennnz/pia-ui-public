# Data model

## Manifest

`data/manifests/demo_doc_manifest.json`

Contains:
- site name
- generation timestamp
- list of available documents
- per-document file paths

## Per-document bundle

Each document folder under `data/demo_docs/<DOC_ID>/` contains:
- `source_metadata.json`
- `privacy_map.json`
- `evidence_spans.json`
- `visual_graph.json`
- `summary_card.json`
- `raw_text.txt`

## Risk comparison payloads

Stored under `data/hidden_risk/`

These include:
- document summary
- decision tree / visible operational structure
- inferred risks
- inferred mitigations
- open questions
- stated risks
- comparison summary

## Current documents

- `PIA-PILOT-001` - Social Media
- `PIA-PILOT-005` - CRS
- `PIA-PILOT-003` - Qualtrics
- `PIA-HEALTH-001` - Blue Button API
- `PIA-HEALTH-002` - CMS Facebook Ads TPWA
- `PIA-PILOT-007` - BFMS
