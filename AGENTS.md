# Agent Rules — `vonyx-site` (Static Web & Legal Pages)

> **Workspace Overview**: [../llms.txt](../llms.txt) | **Charter**: [../.ia/00_CORE/RULES.md](../.ia/00_CORE/RULES.md)

## Scope & Build
- **Preflight**: Ensure `graphify-out/graph.json` exists (`[ -f graphify-out/graph.json ] || (cd .. && bash vonyx-ai/scripts/setup-graphify.sh)`).
- Static marketing & compliance site (`index.html`, `privacy.html`, `delete-account.html`, `styles.css`, `theme.js`, `i18n.js`, `Dockerfile`).
- Deployed via Nginx (`Dockerfile`); verify links, FR/EN toggle (`i18n.js`), and CSP/assets locally before pushing.

## Invariants
1. **Canonical Domains**: Reference `https://vonyx-site.sysyy.fr` (marketing/legal site), `https://vonyx.sysyy.fr` (web app), and `https://api.vonyx.sysyy.fr` (API, e.g. public deletion requests in `delete-account.html`).
2. **Play Store Compliance**: Keep `privacy.html` and `delete-account.html` accurate with `vonyx-api` `/auth/delete-account` and `vonyx-app` Data Safety disclosures.
3. **Visual Parity**: Keep Editorial Cream & Obsidian Void palettes aligned with `vonyx-app` tokens.
