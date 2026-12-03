import { SCENES } from "./script";
import { FPS } from "./theme";

// Smooth natural pacing: 0.47s natural breath between lines (no sluggish dead air)
export const LEAD = 8;
export const GAP = 14;   // ~0.47s smooth transition pause between steps
export const TAIL = 24;  // 0.8s hold at end of scene

export type RoadmapProps = {
  durations: number[];
  lineFrames: (number[] | null)[];
  speechFrames: (number[] | null)[];
  voiceReady: boolean;
  subtitles: boolean;
  music: boolean;
};

export const defaultDurations = () => SCENES.map((s) => Math.round(s.estSec * FPS));

let REG: (number[] | null)[] = [];
export const setLineTiming = (lf: (number[] | null)[]) => {
  REG = lf;
};

export type Span = { s: number; e: number };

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

const splitText = (text: string, max = 175): string[] => {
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

export const cuesFor = (lines: string[], dur: number, speechFrames?: number[] | null): Cue[] => {
  const spans = lineSpans(lines, dur);
  const cues: Cue[] = [];
  lines.forEach((ln, i) => {
    const { s, e } = spans[i];
    const spokenEnd = speechFrames && speechFrames[i] ? Math.min(e, s + speechFrames[i] + 36) : e;
    const parts = splitText(ln);
    const tot = parts.reduce((a, p) => a + p.length, 0) || 1;
    let acc = s;
    parts.forEach((p, k) => {
      const d = ((spokenEnd - s) * p.length) / tot;
      cues.push({
        s: Math.round(acc),
        e: Math.round(acc + d) + (k === parts.length - 1 ? 10 : 0),
        t: p,
      });
      acc += d;
    });
  });
  return cues;
};
