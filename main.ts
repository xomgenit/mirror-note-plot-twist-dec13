// One-line note you'd stick on a bathroom mirror.
// The note does three morning jobs at once: coffee is ready, the lost
// keys are located (in a shoe, unexplained), and the reader gets a
// compliment with a twist — warmth, wit, and a real housemate's voice.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning! Coffee's on, keys are in your shoe (don't ask), and the person in this mirror is still my favorite plot twist.";

// Gate guard: one line, 1-140 characters, fail loudly if broken.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
