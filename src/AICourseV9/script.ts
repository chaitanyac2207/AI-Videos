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
  "#00A8CC", // 2 why oop
  "#2F80ED", // 3 class vs object
  "#0097A7", // 4 constructor & self
  "#3D5AFE", // 5 instance vs class attributes
  "#7B5CFF", // 6 methods: instance, class, static
  "#00B8D9", // 7 encapsulation & @property
  "#2563EB", // 8 inheritance & super()
  "#7C3AED", // 9 polymorphism & abstraction
  "#D97706", // 10 magic dunder methods
  "#059669", // 11 student management project
  "#DC2626", // 12 common pitfalls & best practices
  "#10B981", // 13 summary, homework & teaser
];

const TE_TITLES = [
  "పరిచయం & OOP Roadmap",
  "OOP ఎందుకు నేర్చుకోవాలి?",
  "Class మరియు Object తేడా",
  "Constructor & self రహస్యం",
  "Instance vs Class Attributes",
  "3 రకాల Methods",
  "Encapsulation & @property",
  "Inheritance & super()",
  "Polymorphism & Abstraction",
  "Magic Dunder Methods",
  "Student Management System",
  "ముఖ్యమైన తప్పులు & Best Practices",
  "సారాంశం & Homework",
];

const EST_SECS = [85, 95, 95, 105, 95, 105, 105, 105, 105, 95, 120, 85, 90];

export const SCENES: SceneMeta[] = raw.map((s, i) => ({
  id: s.id,
  no: i + 1,
  title: s.title,
  te: TE_TITLES[i] ?? s.title,
  accent: ACCENTS[i] ?? "#1F6BFF",
  estSec: EST_SECS[i] ?? 90,
  lines: s.lines,
}));
