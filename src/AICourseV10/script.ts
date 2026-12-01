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
  "#00A8CC", // 2 what is a module
  "#2F80ED", // 3 built-in modules
  "#0097A7", // 4 import styles
  "#3D5AFE", // 5 custom module
  "#7B5CFF", // 6 python package
  "#00B8D9", // 7 what is file handling
  "#059669", // 8 writing files
  "#10B981", // 9 reading files & modes
  "#2563EB", // 10 with open()
  "#059669", // 11 mini-project student saver
  "#DC2626", // 12 common mistakes
  "#D97706", // 13 summary & homework
  "#1F6BFF", // 14 outro & next video
];

const TE_TITLES = [
  "పరిచయం & Recap",
  "Module అంటే ఏంటి?",
  "Built-in Modules",
  "Import పద్ధతులు",
  "Custom Module తయారీ",
  "Python Package అంటే ఏంటి?",
  "File Handling పరిచయం",
  "Writing Files",
  "Reading Files & Modes",
  "with open() Context Manager",
  "Student Info Saver Project",
  "Common Mistakes",
  "Summary & Homework",
  "Outro & Next Video",
];

const EST_SECS = [60, 120, 120, 90, 150, 120, 60, 120, 150, 60, 150, 30, 60, 20];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
