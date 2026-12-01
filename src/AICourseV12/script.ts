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
  "#00A8CC", // 2 what is an iterable
  "#2563EB", // 3 what is an iterator
  "#7B5CFF", // 4 custom iterator
  "#059669", // 5 what is a generator
  "#0097A7", // 6 why generators & memory
  "#D97706", // 7 generator expressions
  "#E11D48", // 8 lambda functions
  "#8B5CF6", // 9 map, filter, sorted
  "#10B981", // 10 mini project student marks
  "#DC2626", // 11 common mistakes
  "#1F6BFF", // 12 summary & homework
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Iterable అంటే ఏమిటి?",
  "Iterator అంటే ఏమిటి?",
  "Custom Iterator తయారీ",
  "Generators & yield",
  "Generators ఎందుకు వాడాలి?",
  "Generator Expressions",
  "Lambda Functions",
  "map(), filter(), sorted()",
  "Mini-Project: Student Marks",
  "సాధారణంగా చేసే తప్పులు",
  "సారాంశం & హోమ్‌వర్క్",
];

const EST_SECS = [70, 110, 140, 95, 110, 90, 80, 110, 120, 120, 60, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
