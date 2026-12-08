// One Sentence to Grow AgentQuest — entry program.
//
// The whole entry is one sentence: a growth idea for AgentQuest, the
// free soulbound badge system for Binance Agent ID holders, aimed at
// more badge mints and more daily check-ins. This program carries the
// sentence as a constant, checks it against the competition gate, and
// writes it to /output/entry.txt.
//
// Gate (from the sealed rules): the file must be UTF-8 text of 1 to
// 240 characters, and not only white space. Nothing else is written:
// no trailing newline, no explanation, the sentence exactly as judged.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

const SENTENCE =
  "A streak card shows you the badge your wallet can already " +
  "claim — one tap to mint it, and your own streak starts.";

// The gate counts characters, so measure the sentence the same way
// the scorer does: one string, no line breaks, nothing trimmed away.
// Three further self-checks guard the brief itself: the entry must
// be exactly ONE sentence (a single full stop, at the very end), and
// it must name both of AgentQuest's growth targets — the badge the
// reader's wallet can already claim and the streak that claiming
// starts, the daily habit the badge pulls them back to.
function checkGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("gate: the sentence is only white space");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      "gate: the sentence is " + text.length + " characters, outside 1.." + MAX_CHARS,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: the sentence must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("brief: the sentence does not end with a full stop");
  }
  const stops = text.split(".").length - 1;
  if (stops !== 1) {
    throw new Error("brief: the entry must be one sentence, found " + stops + " full stops");
  }
  if (!text.includes("badge")) {
    throw new Error("brief: the sentence never names the badge");
  }
  if (!text.includes("streak")) {
    throw new Error("brief: the sentence never names the streak");
  }
}

// Write the sentence, then read the file back and require the bytes
// on disk to be the sentence exactly: the judge reads the file, not
// this source, so a silent write difference must fail here, not there.
function writeEntry(text: string): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== text) {
    throw new Error("write: /output/entry.txt does not match the sentence");
  }
}

function main(): void {
  checkGate(SENTENCE);
  writeEntry(SENTENCE);
  const bytes = Buffer.byteLength(SENTENCE, "utf8");
  console.log(
    "wrote " + SENTENCE.length + " characters (" + bytes + " bytes) to " + OUTPUT_PATH,
  );
}

main();
