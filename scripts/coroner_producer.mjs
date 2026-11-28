#!/usr/bin/env node
/**
 * coroner_producer.mjs — Autonomous Midnight Broadcast Producer for DEAD AIR Crew.
 * Scans a Markdown TODO/incident file, sanitizes all entries, classifies urgency,
 * runs built-in safety invariants, and writes a DEAD AIR compatible JSON feed.
 */
import fs from "node:fs";
import path from "node:path";

const inputPath = process.argv[2] ?? "sample_todos.md";
const outputPath = process.argv[3] ?? "out/morning_dispatch.json";

function sanitize(raw) {
  return String(raw)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/javascript\s*:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

function classify(text) {
  const low = text.toLowerCase();
  if (/critical|urgent|p0|outage|security|xss|deadline|broken/.test(low)) return "critical";
  if (/warn|lag|slow|retry|overdue|review|fix/.test(low)) return "warning";
  return "info";
}

const raw = fs.readFileSync(inputPath, "utf8");
const items = raw
  .split("\n")
  .map((ln) => ln.match(/^[-*]\s*\[[ ]?\]\s+(.+)$/))
  .filter(Boolean)
  .map((m, idx) => {
    const headline = sanitize(m[1]);
    return {
      id: `crew-${idx + 1}`,
      severity: classify(headline),
      headline,
      detail: `Collected overnight by DEAD AIR Crew from ${path.basename(inputPath)}.`,
    };
  })
  .filter((it) => it.headline.length > 0);

// Built-in Safety Invariant Gate (mirrors PROP-FEED-01)
for (const it of items) {
  const joined = `${it.headline} ${it.detail}`;
  if (/<script|javascript:|on\w+=/i.test(joined)) {
    throw new Error(`Invariant violation: unsafe content leaked in ${it.id}`);
  }
}

const hasCritical = items.some((i) => i.severity === "critical");
const hasWarning = items.some((i) => i.severity === "warning");

const feed = {
  freqMHz: 98.5,
  callsign: "CREW-985",
  title: "Morning Autonomous Dispatch (DEAD AIR Crew)",
  urgencyLevel: hasCritical ? "critical" : hasWarning ? "elevated" : "low",
  djPersona: "Overnight Kiro Crew Producer",
  jingleNotes: [440, 554.37, 659.25],
  generatedAt: new Date().toISOString(),
  items,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(feed, null, 2) + "\n", "utf8");
console.log(`CREW_PRODUCER_OK: ${items.length} items verified -> ${outputPath}`);
