# Steering: DEAD AIR Crew (Midnight Broadcast Producer)
- Always sanitize extracted TODO/log items against `<script>`, `javascript:`, and inline `on*=` attributes before writing JSON.
- Never emit `morning_dispatch.json` unless the built-in invariant gate passes 100%.
- Keep output strictly compatible with DEAD AIR's `ParsedFeed` schema (`freqMHz: 98.5`).
