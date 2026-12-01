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
  "#00A8CC", // 2 what are probability and statistics
  "#2563EB", // 3 basic probability
  "#7B5CFF", // 4 addition and multiplication rules
  "#059669", // 5 conditional probability
  "#D97706", // 6 basic statistics
  "#8B5CF6", // 7 probability distributions
  "#10B981", // 8 python statistics
  "#E11D48", // 9 python simulation
  "#1F6BFF", // 10 how probability helps AI
  "#7B5CFF", // 11 summary & homework
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Probability & Statistics పరిచయం",
  "బేసిక్ Probability సూత్రాలు",
  "Addition & Multiplication Rules",
  "Conditional Probability & AI",
  "Mean, Median, Mode & Variance",
  "Probability Distributions & Bell Curve",
  "Python తో Statistics లెక్కింపు",
  "Python లో Coin Toss Simulation",
  "AI లో Probability & Statistics పాత్ర",
  "సారాంశం & హోమ్‌వర్క్",
];

const EST_SECS = [75, 80, 95, 85, 85, 110, 90, 85, 90, 75, 85];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 85,
  lines: s.lines,
}));
