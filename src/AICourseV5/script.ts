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
  "#0284c7", // 1 intro & recap
  "#0d9488", // 2 what are conditional statements
  "#6366f1", // 3 the if statement & indentation
  "#10b981", // 4 if-else statement
  "#f59e0b", // 5 if-elif-else multiple choices
  "#8b5cf6", // 6 nested if statements
  "#0ea5e9", // 7 logical operators in conditions
  "#ec4899", // 8 pass statement & truthy checks
  "#14b8a6", // 9 mini-project: smart ATM system
  "#ef4444", // 10 common mistakes & best practices
  "#3b82f6", // 11 summary & homework
];

const TE_TITLES = [
  "పరిచయం & Recap",
  "Conditionals అంటే ఏమిటి?",
  "if Statement & Indentation",
  "if-else Two-Way Decisions",
  "Multiple Choices (elif)",
  "Nested if Statements",
  "Logical Operators (and, or, not)",
  "pass Statement & Truthy Checks",
  "Smart ATM System Project",
  "Common Mistakes & Best Practices",
  "Summary & Homework",
];

const EST_SECS = [75, 75, 105, 95, 110, 100, 95, 85, 125, 85, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#0284c7",
  estSec: EST_SECS[i] ?? 90,
  lines: s.lines,
}));
