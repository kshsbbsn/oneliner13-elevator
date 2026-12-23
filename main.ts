import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I stopped between 4 and 5 because the woman from 9 mashes my Door Close button like it owes her money, and I finally wanted sixty seconds without her.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf-8");
} catch {
  writeFileSync("./entry.txt", entry, "utf-8");
}

console.log(entry);
