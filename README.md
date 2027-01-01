# Clone Prep Kit

A generic, clean-room UI kit, fidelity pipeline and quality gates for a 72-hour build sprint. Nothing here is derived from any product; every component, style and token was authored for this kit.

## What is in it
- `app/` Next.js App Router shell with a live showcase page.
- `components/kit.tsx` primitives: button, field, input, select, card, badge, tabs, dialog, toast, table, command palette.
- `components/states.tsx` loading skeletons, empty state, inline error.
- `hooks/` undo/redo, keyboard shortcuts, local draft persistence, media query.
- `app/globals.css` design tokens, light and dark.
- `tests/fidelity.spec.ts` Playwright: screenshots at 1440/1024/768/390 and a hard gate on console warnings, errors and failed requests.
- `scripts/diff.mjs` pixel diff between our screenshot and a target screenshot.
- `docs/` kickoff intake checklist, AI disclosure template, 60-second walkthrough script.

## Setup
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export into out/
npm run fidelity     # screenshots + console gate (writes shots/)
node scripts/diff.mjs shots/desktop-1440.png shots/target-desktop-1440.png shots/diff.png
```

## Rules this kit assumes
Clean-room only: no DOM dumps, no copied CSS or JS bundles, no hotlinked assets. Every screen ships with loading, empty and error states. The deployed build is labelled a Clone Hackathon entry.
