import raw from "./script.te.json";

export type SceneMeta = {
  id: string;
  no: number;
  title: string;
  te: string;
  accent: string;
  estSec: number;
  lines: string[];
};

const ACCENTS = [
  "#1F6BFF", // 1 intro
  "#00A8CC", // 2 what are loops
  "#2F80ED", // 3 for loop
  "#0097A7", // 4 range()
  "#3D5AFE", // 5 practical for
  "#00B8D9", // 6 while loop
  "#5B6CFF", // 7 for vs while
  "#1E88E5", // 8 break
  "#00ACC1", // 9 continue
  "#3F6BFF", // 10 nested loops
  "#2979FF", // 11 mini project
  "#4C6FFF", // 12 common mistakes
  "#1F6BFF", // 13 summary
  "#2979FF", // 14 outro
];

const TE_TITLES = [
  "పరిచయం & Recap",
  "Loops అంటే ఏమిటి?",
  "for Loop",
  "range() Function",
  "Practical Examples",
  "while Loop",
  "for vs while తేడా",
  "break Statement",
  "continue Statement",
  "Nested Loops",
  "Multiplication Table",
  "Common Mistakes",
  "Summary & Homework",
  "Outro",
];

const EST_SECS = [90, 60, 150, 120, 90, 180, 60, 60, 60, 90, 120, 45, 60, 20];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 90,
  lines: s.lines,
}));
