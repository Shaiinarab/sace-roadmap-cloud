# Link audit — Cloud & Infrastructure Roadmap

**Task:** `link-audit`  
**Checked:** 2026-12-25  
**Files audited:** `index.html`, `stages.html`  
**Method:** extract every absolute HTTP(S) `href` from both files, deduplicate, then request page content through Exa web fetch.

## Result

**14 unique URLs. All 14 returned page content during this check.** No confirmed dead link was found in the audited HTML.

| URL | Purpose | Result on 2026-12-25 | Notes |
|---|---|---|---|
| https://docs.docker.com/ | Docker documentation | Retrieved | Official docs |
| https://docs.k3s.io/ | K3s documentation | Retrieved | Official docs |
| https://github.com/Shaiinarab/sace-roadmap-cloud | Repository | Retrieved | GitHub page accessible; main branch remained unchanged until PR merge |
| https://github.com/awesome-selfhosted/awesome-selfhosted | Self-hosted software catalogue | Retrieved | Community-maintained list; check each project's license separately |
| https://kubernetes.io/docs/home/ | Kubernetes documentation | Retrieved | Official docs |
| https://man7.org/linux/man-pages/ | Linux man pages | Retrieved | Public reference |
| https://shaiinarab.github.io/sace-hub/ | SACE Hub | Retrieved | Public page; institutional approval is not implied |
| https://shaiinarab.github.io/sace-hub/programs/ | SACE programme catalogue | Retrieved | Public page |
| https://shaiinarab.github.io/sace-roadmap-cloud/ | Live cloud roadmap | Retrieved | This fetch saw the currently published main-branch version, not the unmerged PR branch |
| https://shaiinarab.github.io/sace-roadmap-electronics/ | Electronics roadmap | Retrieved | Live page returned; its own self-check claims require separate review |
| https://shaiinarab.github.io/sace-roadmap-linux/ | Linux roadmap | Retrieved | Live page returned; its own self-check claims require separate review |
| https://shaiinarab.github.io/sace-roadmap-networking/ | Networking roadmap | Retrieved | Live page returned; its own self-check claims require separate review |
| https://shaiinarab.github.io/sace-roadmap-special-ops/ | Special Ops roadmap | Retrieved | Live page returned; its own self-check claims require separate review |
| https://slsa.dev/ | SLSA supply-chain framework | Retrieved | Official project site |

## What this result does and does not prove

- The fetch service returned content for every unique external link extracted from the two checked HTML files.
- This is not a complete DNS/TLS/status-code test from a browser inside Iran. Regional filtering, ISP-specific routing, rate limits, redirects and login walls may differ.
- It does not audit links inside the target pages, README, AI-LEARNING.md, or the full dependency chain of remote assets.
- The SACE cloud homepage fetch returned the published main-branch version; it did not include changes on `upgrade/2026-12-25-cloud-roadmap` because those changes are still under review.
- Four sibling SACE roadmaps returned public pages. Their diagnostic wording and shared engine should be reviewed separately; reachability is not a quality endorsement.

## Follow-up

1. Re-run a true HTTP/TLS link check from a network inside Iran before describing any service as reliably accessible there.
2. Keep public mirror endpoints optional until ownership, TLS, integrity, maintenance and availability are independently verified.
3. Audit the external links embedded within each linked roadmap as separate tasks.

**Status:** This file satisfies the repository wants item for the current HTML link inventory and content-retrieval check. Iran-region availability remains OPEN.
