import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I stopped between 4 and 5 because the woman from 9 mashes my Door Close button like it owes her money, and I finally wanted sixty seconds without her.";

// Gate guard: exactly one line, 1-160 characters, no surrounding quotes.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error(`Entry must be one line of 1-160 characters, got ${entry.length}.`);
}

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf-8");
} catch {
  writeFileSync("./entry.txt", entry, "utf-8");
}

console.log(entry);
