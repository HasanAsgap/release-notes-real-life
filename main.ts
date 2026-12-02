import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry must be exactly one line: a single release-note sentence.
// No trailing newline is allowed because the output is copied byte-for-byte.
const entryPath = join(process.cwd(), "entry.txt");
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
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
