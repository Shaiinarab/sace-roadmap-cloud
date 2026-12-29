# AGENTS.md — SACE Cloud & Infrastructure Roadmap

## Project identity

This is an independent SACE student-learning initiative. It is not an official representative of Zand Institute or another institution. Do not imply institutional approval, funding, facilities or partnerships unless a primary source documents them.

## Source and runtime

- This repository publishes a static Persian RTL site through GitHub Pages.
- `index.html` is the landing page and owns the self-check configuration/container.
- `stages.html` is a static detailed view; it must not embed another copy of the diagnostic or load the diagnostic engine.
- `assets/sace-diag.js` is the browser diagnostic engine. It must remain generic and safe for configuration text.
- `assets/sace-pathway.css`, `assets/fonts.css` and `assets/fonts/*.woff2` are self-hosted assets.
- `llms.txt`, `README.md`, `SIDEWAYS.md` and `wants/` are repository-local references.
- There is no backend, cloud database, API service or build framework. The published site remains static HTML/CSS/JavaScript. TypeScript 7.1.2 is used only to type-check the JSDoc-annotated diagnostic JavaScript; no TypeScript bundle is required at runtime.

## Local checks

Requirements: Node.js 24+ and npm for the diagnostic type-check/validator; Python 3 for local preview.

```bash
npm ci
npm run check
python3 -m http.server 8000
```

Open `http://localhost:8000/index.html`.

The validator checks diagnostic config structure, question/answer indices, page navigation, and the absence of unsafe renderer patterns. It does not verify every external URL or guarantee access from an Iranian network.

## Diagnostic integrity and security

- This short quiz is an orientation self-check, not a standardized assessment, psychometric CAT, placement certificate or proof of mastery.
- One question cannot establish proficiency in a topic.
- Use `createElement` and `textContent`; never inject config or user-facing text through `innerHTML`.
- Accept only same-origin or HTTPS links; external anchors must use `rel="noopener noreferrer"`.
- Preserve keyboard operation, visible focus, screen-reader announcements and reduced-motion behavior.
- Keep the sole diagnostic configuration in `index.html`; keep `stages.html` linked to the real index anchor.

## Iran-first, local-first curriculum rules

- A local VM, localhost or private LAN must be sufficient for the base path.
- A public domain, public IPv4, VPS, cloud account or hosted GPU is optional—not a prerequisite for learning containers, Compose, backup, monitoring or basic orchestration.
- A public TLS/DNS exercise may need a domain and reachable endpoint; label that as an optional deployment lab and state possible costs.
- Do not claim a cloud free tier is available without a card/KYC or in Iran unless current official evidence and direct access tests establish that.
- Do not recommend a public registry mirror as trusted solely because it appears in a list. Record owner, TLS, status, digest/provenance, maintenance and privacy constraints; otherwise mark it OPEN/optional.
- Prefer upstream signed releases, checksums, pinned versions, private/local registries, cached artifacts and documented air-gap paths.
- Keep secrets out of Git and public AI tools. Use synthetic data for public labs.

## Evidence and versions

- Cite primary upstream documentation and exact release pages for changing versions.
- Record checked dates for changing technical claims.
- Distinguish free software, free hosted service, free trial, hardware cost and hosted compute.
- Never describe an experimental or heuristic self-check as a validated proficiency test.

## Wants workflow

Before working on a wants item, read this file, `README.md`, `AI-LEARNING.md` and `wants/README.md`. Claim one open item, write only to its declared `target_path`, cite primary sources with URLs and access dates, and mark unverified access/cost as OPEN. Update `wants/wants.json` and `wants/README.md` only after acceptance criteria are met.
