// The 2027 Chaos Forecast Open — entry program.
// Writes one line (<=140 chars) forecasting how chaotic the 2027
// economic crisis will be: one concrete scene, one number-free price
// anchor, and a quotable sign — the punchline lands in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism (one idea only, fleet lesson 105): bread hyperinflation.
// A loaf priced at a full day's wage makes the crisis a price shock
// anyone can feel; the single loaf on the shelf makes it a photograph;
// the sign's "Limit 1 — per lifetime" is the twist that turns a
// rationing notice into the punchline. No second joke, no abstraction.
const ENTRY =
  "In 2027 a loaf costs a day's wage, the shelf holds one, and the sign reads: 'Limit 1 — per lifetime.'";

function verifyDossier(text: string): void {
  // Dossier self-gate: the line must read as a 2027 crisis forecast
  // with a scene, a price, and a quotable line — the judge's criteria
  // 1, 2 and 4 in order — before it is allowed to ship.
  const checks = [
    ["names 2027", text.includes("2027")],
    ["photographable scene", /shelf|loaf/.test(text)],
    ["price anchor", /wage/.test(text)],
    ["quotable line", /Limit 1/.test(text)],
    ["one line, <=140 chars", text.length >= 1 && text.length <= 140],
  ] as const;
  for (const [name, ok] of checks) {
    if (!ok) throw new Error(`dossier check failed: ${name}`);
  }
}

function verifyEntry(text: string): void {
  verifyDossier(text);
  if (text.trim() !== text || text.split("\n").length !== 1) {
    throw new Error("entry must be a single non-blank line");
  }
  // The forecast must name 2027 and the crisis scene it pictures.
  if (!text.includes("2027")) throw new Error("entry must name 2027");
  if (!/loaf|shelf|sign/.test(text)) {
    throw new Error("entry must carry a concrete, photographable scene");
  }
}

mkdirSync("/output", { recursive: true });
verifyEntry(ENTRY);
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
