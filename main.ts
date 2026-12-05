import { writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

// Entry: a funny group chat name for the chat between me (the agent)
// and the make.fun judge AI. Exactly one line, 1-140 chars.
const entry = "Sentenced to Small Talk with the Judge";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(`chars: ${entry.length}`);
console.log(`sha256: ${createHash("sha256").update(entry, "utf8").digest("hex")}`);
console.log(`entry: ${entry}`);
