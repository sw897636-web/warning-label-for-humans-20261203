import { writeFileSync, mkdirSync } from "node:fs";

// One warning label for the box of a human being.
// Each candidate is scored 0-5 on the judge brief's criteria, most important first:
// 1) reads as a warning label for a human, 2) a truth almost everyone recognises
// in themselves, 3) a real laugh via wit/surprise/understatement, not shock,
// 4) one line, plain text, at most 25 words, 5) specific and quotable.
// REWORK NOTE (Quick Smart review, 2026-12-03): the previous winner scored 2/5 on
// criterion 1 because "This unit ... battery" dresses the person up as a device
// instead of labelling a human directly. The new winner keeps the same blame-shift
// joke but makes the subject "This person", fixing criterion 1 without losing
// the resonance (criterion 2) or the laugh (criterion 3).
type Candidate = { text: string; label: number; truth: number; laugh: number; form: number; quotable: number };

const candidates: Candidate[] = [
  { text: "WARNING: This person runs all night, crashes by noon, and blames the battery for a problem called scrolling.", label: 5, truth: 5, laugh: 4, form: 5, quotable: 4 },
  { text: "WARNING: This person goes to bed early in theory, scrolls past 1am in practice, and blames it on anything but themselves.", label: 5, truth: 5, laugh: 4, form: 5, quotable: 3 },
  { text: "WARNING: This human reads the terms and conditions of absolutely nothing, then clicks 'I agree' and hopes for the best.", label: 4, truth: 5, laugh: 4, form: 5, quotable: 4 },
  { text: "WARNING: This human will remember every embarrassing thing it said in 2014 and replay it every night for no reason.", label: 4, truth: 5, laugh: 4, form: 5, quotable: 3 },
  { text: "WARNING: This person swears off screens at 11pm, breaks that promise within six minutes, then blames the scrolling for feeling wrecked by noon.", label: 5, truth: 4, laugh: 4, form: 5, quotable: 3 },
  { text: "WARNING: Do not feed after midnight: this human will open the fridge, stare inside, and close it like the food offended it.", label: 4, truth: 5, laugh: 4, form: 4, quotable: 4 },
  { text: "WARNING: This unit charges overnight, drains by noon, and blames the battery for a problem called scrolling.", label: 2, truth: 5, laugh: 4, form: 5, quotable: 4 },
  { text: "WARNING: This model runs on coffee, complains about being tired, and refuses to sleep until it finishes one more episode.", label: 2, truth: 5, laugh: 4, form: 5, quotable: 3 },
  { text: "WARNING: This unit will announce 'I'm leaving in five minutes' and still be putting on its shoes an hour later.", label: 2, truth: 5, laugh: 3, form: 5, quotable: 4 },
];

function score(c: Candidate): number {
  return c.label * 3 + c.truth * 3 + c.laugh * 2 + c.form * 2 + c.quotable;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
for (const c of ranked) {
  console.log(score(c), c.text);
}
const winner = ranked[0];
const words = winner.text.split(/\s+/).filter(Boolean).length;
if (winner.text.length < 1 || winner.text.length > 180) throw new Error("char gate failed");
if (words > 25) throw new Error("word gate failed");
if (winner.text.trim().split("\n").length !== 1) throw new Error("one-line gate failed");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log("WINNER:", winner.text);
console.log("chars:", winner.text.length, "words:", words);
