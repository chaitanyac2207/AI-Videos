// Light "futuristic tech" theme (NOT black): sky-white gradients, cyan + electric blue, navy ink.
export const W = 1920;
export const H = 1080;
export const FPS = 30;

export const C = {
  ink: "#0A1F44",
  sub: "#3A5A8C",
  blue: "#1F6BFF",
  cyan: "#00B8D9",
  white: "#FFFFFF",
  sky: "#EAF4FF",
  mist: "#D8E9FF",
  violet: "#6C5CE7",
  green: "#12B886",
  amber: "#F59F00",
  rose: "#F03E6E",
  line: "#B7D0F5",
};

// Telugu glyphs: Noto Sans Telugu if installed, else Windows' built-in Nirmala UI.
export const FONT = `"Noto Sans Telugu","Nirmala UI","Segoe UI","Inter",system-ui,sans-serif`;
export const MONO = `"Cascadia Code","Consolas","Courier New",monospace`;

/** Optional: drop real brand logos (SVG/PNG) into public/logos and map them here, e.g. Python: "logos/python.svg".
 *  Until then the project draws clean monogram tiles (no trademarked logos are reproduced). */
export const LOGOS: Record<string, string> = {};
