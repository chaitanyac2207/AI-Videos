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
  "#00A8CC", // 2 matrix types
  "#2563EB", // 3 determinants
  "#7B5CFF", // 4 3x3 determinant
  "#059669", // 5 matrix inverse
  "#E11D48", // 6 eigenvalues & eigenvectors
  "#D97706", // 7 calculate eigenvalues
  "#8B5CF6", // 8 installing numpy
  "#10B981", // 9 coding matrix types & det
  "#2563EB", // 10 coding matrix inverse
  "#7B5CFF", // 11 coding eigenvalues
  "#E11D48", // 12 how useful in AI
  "#1F6BFF", // 13 summary & homework
];

const TE_TITLES = [
  "పరిచయం & రీక్యాప్",
  "Types of Matrices",
  "Determinant అంటే ఏమిటి?",
  "3×3 Matrix Determinant",
  "Matrix Inverse",
  "Eigenvalues & Eigenvectors",
  "Eigenvalues లెక్కింపు విధానం",
  "NumPy సెటప్ & వెరిఫికేషన్",
  "Coding: Matrix Types & Det",
  "Coding: Matrix Inverse",
  "Coding: Eigenvalues & Vectors",
  "AI & PCA లో వీటి ప్రాముఖ్యత",
  "సారాంశం & హోమ్‌వర్క్",
];

const EST_SECS = [70, 110, 95, 75, 100, 95, 80, 50, 95, 95, 90, 80, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 60,
  lines: s.lines,
}));
