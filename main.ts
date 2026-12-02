import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry must be exactly one line: a single release-note sentence.
// No trailing newline is allowed because the output is copied byte-for-byte.
// botDir is the folder holding this program, so the entry is found even
// when the program is run from another working directory.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const entryPath = join(botDir, "entry.txt");
const text = readFileSync(entryPath, "utf8");
if (text.length === 0 || text.trim().length === 0) {
  throw new Error("entry.txt is empty");
}
if (text.length > 160) {
  throw new Error("entry.txt exceeds 160 characters");
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
if (text !== text.trim()) {
  throw new Error("entry.txt must not start or end with whitespace");
}
if (!text.includes("(") || !text.includes(")")) {
  throw new Error("entry.txt must include a bug-ticket reference in parentheses");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
