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
  "#00A8CC", // 2 what is calculus
  "#2563EB", // 3 mathematical functions
  "#7B5CFF", // 4 what is a limit
  "#059669", // 5 what is a derivative
  "#D97706", // 6 python derivatives
  "#8B5CF6", // 7 what is a gradient
  "#E11D48", // 8 how calculus helps AI learn
  "#10B981", // 9 python gradient descent
  "#1F6BFF", // 10 video summary
  "#7B5CFF", // 11 homework & next video
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Calculus అంటే ఏమిటి?",
  "మ్యాథమెటికల్ Functions",
  "Limit అంటే ఏమిటి?",
  "Derivative & Rate of Change",
  "Python లో Derivatives కోడింగ్",
  "Gradient & Partial Derivatives",
  "AI లెర్నింగ్ లో Calculus పాత్ర",
  "Python లో Gradient Descent కోడింగ్",
  "వీడియో సారాంశం",
  "హోమ్‌వర్క్ & తర్వాతి వీడియో",
];

const EST_SECS = [75, 80, 85, 80, 105, 85, 90, 100, 100, 65, 85];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 80,
  lines: s.lines,
}));
