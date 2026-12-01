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
  "#1F6BFF", // 1 intro & recap
  "#00A8CC", // 2 what is a function & first function
  "#2F80ED", // 3 parameters & arguments
  "#0097A7", // 4 return statements & print vs return
  "#3D5AFE", // 5 argument types (positional, keyword, default)
  "#7B5CFF", // 6 local and global scope
  "#00B8D9", // 7 returning multiple values
  "#059669", // 8 mini-project calculator
  "#DC2626", // 9 common mistakes
  "#D97706", // 10 summary & homework
  "#1F6BFF", // 11 outro & next video
];

const TE_TITLES = [
  "పరిచయం & Recap",
  "Function అంటే ఏంటి?",
  "Parameters & Arguments",
  "Return Statements & Scope",
  "Argument Types",
  "Local & Global Variables",
  "Multiple Return Values",
  "Mini Project: Calculator",
  "Common Mistakes",
  "Summary & Homework",
  "Outro & Next Video",
];

const EST_SECS = [60, 120, 150, 180, 180, 120, 60, 240, 30, 60, 20];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
