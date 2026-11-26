import { mkdirSync, writeFileSync } from "node:fs";

// A funny new name for a planet in our solar system, plus the why, in a
// single line: Earth becomes The Group Project — eight billion of us
// share it, and nobody will do the dishes.
const ENTRY =
  "Earth is now The Group Project, because eight billion of us share it and nobody will do the dishes.";

// Gate: 1 to 200 characters, not only whitespace, and a single line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
