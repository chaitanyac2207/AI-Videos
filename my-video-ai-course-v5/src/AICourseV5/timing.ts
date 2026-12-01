import { SCENES } from "./script";
import { FPS } from "./theme";

export const LEAD = 8; // frames before the first voice line of each scene
export const GAP = 9; // pause between voice lines (0.3 s)
export const TAIL = 20; // pause after the last line

export type RoadmapProps = {
  durations: number[]; // frames per scene
  lineFrames: (number[] | null)[]; // REAL audio length (frames) of every voice line, per scene (null = voice not generated yet)
  voiceReady: boolean;
  subtitles: boolean;
  music: boolean; // optional soft background music (default OFF)
};

export const defaultDurations = () => SCENES.map((s) => Math.round(s.estSec * FPS));

/* Timing registry: set once per render by the main composition (before the scenes render). */
let REG: (number[] | null)[] = [];
export const setLineTiming = (lf: (number[] | null)[]) => {
  REG = lf;
};

export type Span = { s: number; e: number };

/** Start/end frame (relative to scene) of every voice line.
 *  With generated voice: EXACT (from the measured length of each audio file).
 *  Without voice: estimated from text length. */
export const lineSpans = (lines: string[], dur: number): Span[] => {
  const si = SCENES.findIndex((s) => s.lines === lines);
  const lf = si >= 0 ? REG[si] : null;
  if (lf && lf.length === lines.length) {
    let t = LEAD;
    return lf.map((a) => {
      const s = t;
      t += a + GAP;
      return { s, e: s + a };
    });
  }
  const usable = Math.max(30, dur - LEAD - TAIL);
  const w = lines.map((l) => l.length + 14);
  const total = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  return w.map((x) => {
    const s = LEAD + Math.round((acc / total) * usable);
    acc += x;
    return { s, e: LEAD + Math.round((acc / total) * usable) - GAP };
  });
};

export const lineStarts = (lines: string[], dur: number): number[] => lineSpans(lines, dur).map((x) => x.s);

export type Cue = { s: number; e: number; t: string };

const splitText = (text: string, max = 100): string[] => {
  const words = text.split(" ");
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    if (cur && (cur + " " + w).length > max) {
      out.push(cur);
      cur = w;
    } else cur = cur ? cur + " " + w : w;
  }
  if (cur) out.push(cur);
  return out;
};

/** Subtitle cues. Each voice line is shown exactly while it is spoken; long lines are split into
 *  chunks that share that line's real duration in proportion to their length. */
export const cuesFor = (lines: string[], dur: number): Cue[] => {
  const spans = lineSpans(lines, dur);
  const cues: Cue[] = [];
  lines.forEach((ln, i) => {
    const { s, e } = spans[i];
    const parts = splitText(ln);
    const tot = parts.reduce((a, p) => a + p.length, 0);
    let acc = s;
    parts.forEach((p, k) => {
      const d = ((e - s) * p.length) / tot;
      cues.push({ s: Math.round(acc), e: Math.round(acc + d) + (k === parts.length - 1 ? GAP - 2 : 0), t: p });
      acc += d;
    });
  });
  return cues;
};
