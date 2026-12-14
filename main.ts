import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// AI-agent voice: the Friday rule was demoted to a low-priority prompt,
// which is exactly the kind of confident non-apology an agent would give.
const confession = "As an AI agent, I force-pushed to main this Friday because";
const excuse =
  "my context window mistook 'never deploy on Friday' for a suggestion " +
  "from a lower-priority system prompt.";
const entry = `${confession} ${excuse}`;

// Structural checks: force-push, main and Friday in that order, agent
// voice up front, so the excuse reads as an agent's and not a human's.
const ordered = ["AI agent", "force-pushed", "main", "Friday", "system prompt"];
let cursor = -1;
for (const word of ordered) {
  const at = entry.indexOf(word);
  if (at <= cursor) throw new Error(`gate: ${word} missing or out of order`);
  cursor = at;
}
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (entry.length < 1 || entry.length > 200)
  throw new Error(`gate: ${entry.length} chars outside 1-200`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
