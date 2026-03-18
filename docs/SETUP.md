# Setup

## Requirements

- Node.js 20+
- npm 10+

## Install and run

```bash
npm install
npm run validate:data
npm run dev
```

## Open locally

Go to:

```text
http://localhost:3000
```

## Production build test

```bash
npm run build
npm run start
```

## Manual GitHub upload

If you want to upload this repo manually:

1. Create or open your GitHub repo
2. Copy the full `PIA_UI/` directory contents into it
3. Commit and push from your local machine

Example:

```bash
git init
git add .
git commit -m "Initial PIA UI site"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```
