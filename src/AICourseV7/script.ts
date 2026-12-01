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
  "#00A8CC", // 2 collections overview
  "#2F80ED", // 3 lists
  "#0097A7", // 4 tuples
  "#3D5AFE", // 5 sets
  "#00B8D9", // 6 dicts
  "#5B6CFF", // 7 compare
  "#2979FF", // 8 project
  "#4C6FFF", // 9 mistakes
  "#1F6BFF", // 10 summary
  "#2979FF", // 11 outro
];

const TE_TITLES = [
  "పరిచయం & Recap",
  "Python Collections పరిచయం",
  "Python Lists",
  "Python Tuples",
  "Python Sets",
  "Python Dictionaries",
  "Collections తేడాలు",
  "Mini Project: Marks System",
  "Common Mistakes",
  "Summary & Homework",
  "Outro & Next Video",
];

const EST_SECS = [90, 60, 210, 120, 150, 210, 60, 210, 45, 45, 20];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
