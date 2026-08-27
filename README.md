# Final Exam Tracker

A focused, high-output daily study tracker for final BDS exam preparation. The experience is designed around one simple loop: select the block, start the clock, produce evidence, and review reality at the end of the day.

## What is included

The app includes a timed daily schedule, active-block selection, pause and reset controls, completion tracking, progress metrics, an accountability score, a non-negotiable rules panel, and an end-of-day review form. Schedule completion and the review are stored in the browser with `localStorage`, so the app works on Vercel without a separate API or account system.

## Run locally

```bash
npm install --prefix frontend
npm run dev
```

The development server runs on the Vite URL shown in the terminal, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## Deployment

The repository includes `vercel.json` with the correct build command and output directory for the `frontend` Vite app. Import the repository into Vercel, or deploy with the Vercel CLI from the repository root. Vercel will install dependencies inside `frontend`, build the app, and serve `frontend/dist`.

## Repository structure

```text
final-exam-tracker/
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── styles.css
│   │   └── types.ts
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── .gitignore
├── package.json
├── README.md
└── vercel.json
```
