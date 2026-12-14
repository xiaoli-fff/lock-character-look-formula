// lock-character-look-formula
// Tilda in Every Shot: Anchor, Seed, Voice
// Dense 998-char formula covering reference sheet/identity anchors,
// shot template, continuity, sound/lip-sync, QC/export, troubleshooting.
// MAKEFUN_OUTPUT_DIR overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "1 REF Tilda,9:gap-tooth,round face,green eyes,copper side-plait,plum duffle#5B2A86,cream scarf,red boots,3.5-head proportions. Sheet front/side/back+6 expressions+4 poses; paste anchor verbatim,never redesign.",
  "2 SHOT [anchor]+[action]+[place/time]+[35mm eye-level,slow push]+[soft left window light]+[flat2D]; NEG extra fingers,changed hair/outfit,photoreal,warped hands.",
  "3 LOCK seed73019,ref.8,LoRA/adapter.65 if supported; wardrobe/prop(striped umbrella,left hand)/bg palette fixed; start each shot from approved last frame,match eyeline/screen direction,cut on action.",
  "4 SOUND voice Tilda-v1 only,bright alto,150wpm; dialogue first,≤12 words/shot,.4s pauses,lip-sync visemes ≤80ms offset; voice-14LUFS,music-18,ambience-28,SFX on action.",
  "5 QC reject face/hair/coat drift; deflicker,inpaint artifacts/hands,interpolate12→24fps,2x upscale last; export1080×1920 H.264 24fps CRF16 AAC192k.",
  "6 FIX drift:ref.9,less motion; flicker:reseed+deflicker; lips:shorten/re-time line; mush:upscale after fixes.",
];

const SEPARATOR = " ";

function buildEntry(parts: readonly string[]): string {
  let entry = "";
  for (const part of parts) {
    entry = entry === "" ? part : entry + SEPARATOR + part;
  }
  return entry;
}

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 1000) {
    throw new Error(`entry length ${entry.length} outside 1-1000 chars`);
  }
  if (entry !== entry.trim()) throw new Error("leading/trailing whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("entry contains a newline");
}

const entry = buildEntry(PARTS);
validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
