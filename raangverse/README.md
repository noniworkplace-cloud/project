# RAANGVERSE by Ruby Raang (prototype)

Internal ERP prototype: Login, RAANG HQ dashboard, KOSH (materials, suppliers, GRN).
Stack: React 18, Vite, Tailwind CSS, Recharts. All data is dummy, kept in the browser (resets on refresh).

## Run locally
    npm install
    npm run dev        # opens http://localhost:5173

## Build
    npm run build      # output in /dist

## Deploy on Vercel
Push this folder to GitHub, then Vercel > Add New > Project > import repo.
Framework: Vite (auto-detected). Build: `npm run build`, Output: `dist`.

## Where to edit
- `src/App.jsx`: all screens and the dummy data at the top (materials, suppliers, sales, SKUs, alerts)
- `src/index.css`: global styles
