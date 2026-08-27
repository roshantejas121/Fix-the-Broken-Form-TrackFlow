# TrackFlow Bug Report Form

A resilient React/Vite bug-report form for the **Fix the Broken Form: Validation & Submission** assignment. The implementation keeps the form controlled and gives the user explicit validation, loading, success, and failure feedback.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Test and build

```bash
npm test
npm run build
```

The mock API waits 1.8 seconds before returning a bug ID. Titles containing `login` intentionally return a structured `409` field error so the error path can be verified without a real backend.

## Live preview

[Open the deployed TrackFlow form](https://roshantejas121.github.io/Fix-the-Broken-Form-TrackFlow/)

## Assignment scope

The behavioral implementation is in `src/App.jsx`. The mock API remains in `src/api.js`, and the reproduction findings and root-cause analysis are in `BUG_REPORT.md`.
