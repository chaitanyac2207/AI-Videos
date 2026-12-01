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
  "#00A8CC", // 2 what is linear algebra
  "#2563EB", // 3 what is a scalar
  "#7B5CFF", // 4 what is a vector
  "#059669", // 5 vector operations
  "#0097A7", // 6 what is a matrix
  "#D97706", // 7 matrix operations
  "#E11D48", // 8 transpose of a matrix
  "#8B5CF6", // 9 installing numpy
  "#10B981", // 10 practical vector ops numpy
  "#2563EB", // 11 practical matrix ops numpy
  "#E11D48", // 12 how used in AI
  "#1F6BFF", // 13 summary & homework
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Linear Algebra అంటే ఏమిటి?",
  "Scalar అంటే ఏమిటి?",
  "Vector అంటే ఏమిటి?",
  "Vector Operations & Dot Product",
  "Matrix అంటే ఏమిటి?",
  "Matrix Operations & Multiplication",
  "Transpose of a Matrix",
  "Installing NumPy",
  "Coding: Vector Ops using NumPy",
  "Coding: Matrix Ops using NumPy",
  "AI లో Vectors & Matrices పాత్ర",
  "సారాంశం & హోమ్‌వర్క్",
];

const EST_SECS = [70, 95, 80, 110, 120, 100, 130, 80, 75, 110, 120, 95, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
