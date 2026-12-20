// The Funniest Excuse — one line, max 160 characters, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic, no network.
//
// Rubric (each 0-5, scored in stage 2):
//   voice      — a specific employee with a specific household, not "I'm sick"
//   landing    — the joke lands in one read, with a turn at the end
//   freshness  — avoids the category cliches (dog ate homework, alien
//                abduction, explosive diarrhea detail, "my goldfish died")
//   density    — one packed line; believable enough to send, funny enough
//                to be forgiven
//
// Draft variants considered:
const CANDIDATES: string[] = [
  "My doctor said rest, fluids, and no meetings — she said the last part twice, which felt less medical and more like she'd met my manager.",
  "Can't come in: my kid sneezed directly into my open mouth yesterday, and today my body is running the full daycare sampler platter.",
  "I tested positive for whatever my kid brought home from daycare, which science officially calls 'the entire petri dish.' See you Thursday.",
  "Fever's at 101 and my cat has claimed my chest like a tiny purring HR department formally denying my return to work.",
  "Sorry, the toddler licked a shopping cart, kissed me full on the mouth, and now we're both seeing the same fever dreams.",
  "I'm out today — I sneezed so hard my back filed a separate complaint, and now two departments of me are on leave.",
  "Stomach flu. I've seen things no bathroom tile should witness, and my dignity needs a day to file the paperwork.",
  "My immune system has unionized, walked out, and left a note that just says 'the daycare germs can run the place today.'",
  "Can't make it in. I tried to get dressed and my body responded like a laptop at 2% battery with forty tabs open.",
  "I have whatever my coworker had last week, plus interest, because apparently germs also believe in compounding.",
  "Out sick: I coughed during the night, woke the baby, woke the dog, and now the whole house is running on fumes and spite.",
  "Doctor's orders are soup, sleep, and staying away from people, which honestly is the first prescription I've ever wanted to frame.",
];

const MAX_CHARS = 160;

// Stage 2 — rubric scores per candidate, in CANDIDATES order:
// [voice, landing, freshness, density], each 0-5.
// Winner (index 0): a sendable doctor's-orders excuse whose last clause
// quietly indicts the manager — the turn reframes medical advice as a
// workplace review, which lands harder than pure gross-out or daycare gags.
const SCORES: ReadonlyArray<readonly [number, number, number, number]> = [
  [5, 5, 5, 4], // no meetings, said twice — manager turn
  [5, 4, 4, 5], // daycare sampler platter — specific and dense
  [4, 4, 4, 4], // entire petri dish — clean, familiar framing
  [5, 4, 4, 4], // cat as HR department — charming, softer excuse
  [5, 4, 4, 4], // shopping cart kiss — vivid cause and effect
  [4, 4, 4, 4], // back filed a complaint — neat double leave
  [4, 4, 3, 4], // bathroom tile paperwork — gross-out adjacent
  [4, 4, 4, 4], // immune system unionized — fresh, abstract
  [3, 4, 4, 4], // laptop at 2% — relatable, common metaphor
  [3, 4, 4, 3], // germs compounding — tidy, thin voice
  [5, 3, 3, 4], // whole house awake — specific, landing flat
  [4, 4, 3, 4], // prescription to frame — warm, less funny
];

function pickWinner(): string {
  let bestIndex = -1;
  let bestTotal = -1;
  for (let i = 0; i < CANDIDATES.length; i++) {
    const line = CANDIDATES[i];
    if (line.length > MAX_CHARS) continue;
    const [voice, landing, freshness, density] = SCORES[i];
    const total = voice + landing + freshness + density;
    if (total > bestTotal) {
      bestTotal = total;
      bestIndex = i;
    }
  }
  if (bestIndex < 0) throw new Error("no candidate within character limit");
  return CANDIDATES[bestIndex];
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pickWinner() + "\n", "utf8");
