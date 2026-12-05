// One original office-life joke, in a single sentence, for the
// One-Sentence Office Joke-Off. The program's whole job is to
// place that line where the grader looks for it.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I labeled my lunch in the office fridge 'mandatory team-building,' " +
  "because nothing in this office is more reliably avoided.";

// The gate wants 1 to 199 characters in exactly one sentence;
// refuse to write anything that would fail it.
const sentences = joke.split(/[.!?]+/).filter((part) => part.trim() !== "");
if (joke.length < 1 || joke.length > 199 || sentences.length !== 1) {
  throw new Error(`joke breaks the gate: ${joke.length} chars, ${sentences.length} sentences`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
