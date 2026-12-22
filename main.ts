import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SENTENCE =
  "I read it at a red light, composed a perfect reply, then the light turned green and my phone, my memory, and my courage all drove off together.";

const MIN_LENGTH = 100;
const MAX_LENGTH = 240;

function validateSentence(text: string): void {
  if (!text) {
    throw new Error("Sentence must not be empty.");
  }
  if (text !== text.trim()) {
    throw new Error("Sentence must be trimmed, with no leading or trailing whitespace.");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Sentence length must be ${MIN_LENGTH}-${MAX_LENGTH} characters; got ${text.length}.`,
    );
  }
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error("Sentence must be a single line without control characters.");
  }
  if (text.includes("—")) {
    throw new Error("Sentence must not contain an em dash.");
  }
  // Exactly one sentence: a single terminal punctuation mark, at the end,
  // and no other sentence-ending punctuation anywhere before it. This also
  // rejects abbreviations and ellipses, which would read as extra breaks.
  if (!/[.!?]$/.test(text) || /[.!?]/.test(text.slice(0, -1))) {
    throw new Error("Sentence must be exactly one sentence ending in ., !, or ?.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Sentence must not contain repeated whitespace.");
  }
}

async function main(): Promise<void> {
  validateSentence(SENTENCE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), `${SENTENCE}\n`, "utf8");
}

await main();
