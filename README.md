# DEAD AIR Crew — Midnight Broadcast Producer (Kiro Crew App)

Companion Kiro Crew repository for **Kiroween 2026 — Bonus: Best Kiro Crew App ($1,000)**.
Main application repo: `https://github.com/<your-github-id>/kiroween-2026-dead-air`

## What It Does
**DEAD AIR Crew** is an autonomous overnight broadcast producer designed for **Kiro Crew**:
1. **Patrols** workspace Markdown TODOs and incident notes overnight.
2. **Triages** severity (`critical` / `warning` / `info`) and strips XSS/unsafe markup.
3. **Verifies** output safety invariants (`zero <script>`, `zero inline on*=`, valid JSON schema, non-empty headlines) before emitting `out/morning_dispatch.json`.
4. **Delivers** a ready-to-broadcast station feed for DEAD AIR (`98.5 PIRATE`).

## Run Locally
```bash
node scripts/coroner_producer.mjs sample_todos.md out/morning_dispatch.json
```

## License
MIT — see [LICENSE](./LICENSE).
