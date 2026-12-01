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
  "#DC2626", // 2 errors vs exceptions
  "#00A8CC", // 3 what is exception handling
  "#2563EB", // 4 try and except
  "#7B5CFF", // 5 specific exceptions
  "#0097A7", // 6 multiple exceptions
  "#059669", // 7 the else block
  "#D97706", // 8 the finally block
  "#E11D48", // 9 raise keyword
  "#8B5CF6", // 10 custom exceptions
  "#10B981", // 11 mini-project safe calculator
  "#DC2626", // 12 common mistakes
  "#1F6BFF", // 13 summary, homework & next video
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Errors vs Exceptions",
  "Exception Handling అంటే ఏమిటి?",
  "try మరియు except బ్లాక్స్",
  "Specific Exceptions హ్యాండ్లింగ్",
  "Multiple Exceptions హ్యాండ్లింగ్",
  "The else బ్లాక్",
  "The finally బ్లాక్",
  "The raise కీవర్డ్",
  "Custom Exceptions తయారీ",
  "Mini-Project: Safe Calculator",
  "సాధారణంగా చేసే తప్పులు",
  "సారాంశం & హోమ్‌వర్క్",
];

const EST_SECS = [70, 110, 60, 120, 140, 110, 95, 110, 110, 85, 150, 60, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
