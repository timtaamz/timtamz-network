<img src="./assets/notebook.svg" width="100%" alt="Timtamz — Trying things. Breaking things. Learning things." />

# Timtamz

## Network Guide

A local-first English learning journal. Start at Learn, answer a question, then visit My Notebook. The most recent answer determines mastery. One Base Sepolia passport tracks self-reported practice.

## Preview

After running npm run build, from the project directory run `python -m http.server 3000 --bind 127.0.0.1 --directory out` and open http://127.0.0.1:3000/ (Windows can use py instead of python). Serve from the root because paths are absolute.

## Development

Use Node 22 or 24 and Python 3.11+. Run npm ci then npm run dev. For the production export run npm run build. Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a trailing slash before a release build for the sitemap, robots and social image. The fallback is VERCEL_URL or localhost. Vercel settings are scoped to this project. No deployment is required to study locally.

After building, run python -m pip install playwright and python -m playwright install chromium, then npm test. CHROME optionally selects a local Chromium executable. CI repeats the build and tests. Browser tests use a temporary HTTP server and intercept the RPC check. No live requests to wallets or faucet claims are needed.

## Maintenance

- pages/[[...slug]].tsx generates static pages and handles progress, search and backup validation. Update seo.mjs and the route count test when adding routes.
- lessons.ts holds the chapters and glossary. Each chapter has an objective, two readings, diagram, mistake, question, two choices, explanation, takeaway, source and exercise index. Correct choices currently alternate starting with the first answer. Check grading if moving chapters.
- labs.tsx implements fictional exercises. The gas model uses integer wei. It omits additional rollup charges.
- network.tsx holds the two Base records and pinned allowlist. Check https://docs.base.org/get-started/connect-to-base before editing any ID, currency, RPC or explorer. Review trust assumptions at https://docs.base.org/ and refresh the editorial date. The optional browser check sends eth_chainId only. A local cache lasts one minute per page session. A response cannot establish uptime or an incident.
- Review https://docs.base.org/get-started/get-funds and https://www.alchemy.com/faucets/base-sepolia before updating eligibility. Label uncertain or stale information explicitly. No claims were made. External services can change.
- The notebook is plain localStorage under tim-guide. Clearing site data removes it. JSON backups contain notes and public references. Never store secrets. The share card only uses aggregate counts.
- Code licensed under MIT. Timtamz artwork belongs to its owner. The Base wordmark comes from https://www.base.org/base-logo.svg and remains subject to brand rights. Nunito and Caveat are distributed via Fontsource under their respective font licenses.

## Browser previews

[Desktop](docs/desktop.png) · [Mobile](docs/mobile.png)
