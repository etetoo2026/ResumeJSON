# ResumeJSON

> Edit your resume as a JSON file — renders to a polished, printable PDF-ready page instantly

## What it does
You maintain your resume as a `resume.json` file (following the [JSON Resume](https://jsonresume.org/) standard). ResumeJSON renders it as a styled, print-optimized web page. Switch themes, tweak layout, then print to PDF — no Word, no Canva, no Google Docs.

## Quick Start
```bash
git clone https://github.com/yourusername/ResumeJSON
cd ResumeJSON
npm install
cp resume.example.json resume.json   # fill in your details
npm run dev
# Open http://localhost:3000 → print → Save as PDF
```

## resume.json Structure
```json
{
  "basics": { "name": "Hassan", "email": "...", "summary": "..." },
  "work": [{ "company": "...", "position": "...", "startDate": "2022-01" }],
  "education": [...],
  "skills": [{ "name": "C#", "level": "Expert" }],
  "projects": [{ "name": "...", "url": "https://github.com/..." }]
}
```

## Features
- 3 built-in themes: Classic, Modern, Minimal
- Print-optimized CSS (no page breaks in wrong places)
- Live hot-reload as you edit `resume.json`
- ATS-friendly output (semantic HTML)
- `npm run export` generates a standalone `resume.html`
- Validates JSON schema and highlights missing fields

## Tech Stack
| Tool | Why |
|------|-----|
| Next.js 14 | SSG: build once, serve static HTML |
| TypeScript | Typed resume schema |
| Tailwind CSS | Theme system via CSS variables |
| `react-to-print` | Browser print trigger |
