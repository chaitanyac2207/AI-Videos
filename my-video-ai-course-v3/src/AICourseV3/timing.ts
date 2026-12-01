import { SCENES } from "./script";
import { FPS } from "./theme";

export const LEAD = 8; // frames before voice starts in each scene
export const TAIL = 20; // pause after voice ends in each scene

export type RoadmapProps = {
  durations: number[]; // frames per scene
  voiceReady: boolean;
  subtitles: boolean;
  music: boolean; // optional soft background music (default OFF)
};

export const defaultDurations = () => SCENES.map((s) => Math.round(s.estSec * FPS));

/** Start frame (relative to scene) of every voice-over line, proportional to its spoken length. */
export const lineStarts = (lines: string[], dur: number): number[] => {
  const usable = Math.max(30, dur - LEAD - TAIL);
  const w = lines.map((l) => l.length + 14);
  const total = w.reduce((a, b) => a + b, 0);
  let acc = 0;
  return w.map((x) => {
    const s = LEAD + Math.round((acc / total) * usable);
    acc += x;
    return s;
  });
};

export type Cue = { s: number; e: number; t: string };

const splitText = (text: string, max = 105): string[] => {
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

/** Subtitle cues for one scene (Telugu + English mix), long lines are split into readable chunks. */
export const cuesFor = (lines: string[], dur: number): Cue[] => {
  const st = lineStarts(lines, dur);
  const end = dur - TAIL;
  const cues: Cue[] = [];
  lines.forEach((ln, i) => {
    const s = st[i];
    const e = i < lines.length - 1 ? st[i + 1] : end;
    const parts = splitText(ln);
    const tot = parts.reduce((a, p) => a + p.length, 0);
    let acc = s;
    parts.forEach((p) => {
      const d = ((e - s) * p.length) / tot;
      cues.push({ s: Math.round(acc), e: Math.round(acc + d), t: p });
      acc += d;
    });
  });
  return cues;
};
