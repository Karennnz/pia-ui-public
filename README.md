# PIA_UI

Website for exploring public Privacy Impact Assessments (PIAs) through:

1. **Privacy Maps** - structured, source-linked privacy summaries
2. **Risk Comparisons** - side-by-side comparison between inferred risks and the stated risk section when available

## Included documents

- **Social Media PIA** - CFPB social media use
- **Consumer Response System (CRS)** - CFPB consumer complaints workflow
- **Qualtrics PIA** - CFPB surveys and website feedback
- **Blue Button API (CMS / HHS)** - beneficiary-authorized access to Medicare claims data
- **CMS Facebook Ads TPWA** - third-party advertising and tracking controls
- **BFMS** - OPM financial management system

## Stack

- **Frontend**: Next.js + TypeScript
- **Styling**: plain CSS
- **Data**: local JSON bundles stored under `data/`
- **Backend**: none required

## Local setup

```bash
npm install
npm run validate:data
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Production-style local check

```bash
npm run build
npm run start
```

## Site structure

```text
app/                 Next.js app router pages
components/          UI building blocks
data/                Embedded document bundles
docs/                Setup notes and page guide
lib/                 Data loading and types
scripts/             Validation helpers
```

## Data provenance

The JSON data in this repo is copied from the existing workspace assets in:
- `PIA_Demo/data/...`

## Notes on live model calls

This repo ships with local data for consistent rendering and review.

If live OpenAI-backed interactions are added later, the next steps would be:
- regenerate Privacy Map fields
- run live risk inference
- support semantic document search
