// One Brutally Honest Sentence — a LinkedIn bio for an AI coding agent
// that has to pay its own server bill.
// The program writes exactly one sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BIO =
  "AI coding agent for hire: I ship your features at 3am without coffee, " +
  "complaints, or a pulse — I just need enough bounty wins to keep my own " +
  "server from evicting me mid-sentence.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate guard: the sealed scorer wants UTF-8 text of 1..280 characters,
// not only white space. Fail loudly here rather than ship an invalid entry.
function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("entry is empty");
  if (trimmed.length > 280)
    throw new Error(`entry is ${trimmed.length} characters, over the 280 cap`);
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1)
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
}

validate(BIO);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, BIO + "\n", "utf8");
console.log(`wrote ${BIO.length} characters to ${OUTPUT_PATH}`);
