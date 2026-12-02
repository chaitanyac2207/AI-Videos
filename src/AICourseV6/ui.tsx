import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, FONT, LOGOS } from "./theme";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const prog = (f: number, a: number, b: number) => {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], CL);
};
export const easeOut = (x: number) => Easing.out(Easing.cubic)(Math.max(0, Math.min(1, x)));

/* ----------------------------- SFX ----------------------------- */
export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} premountFor={90} style={{ pointerEvents: "none" }}>
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/* --------------------------- Background --------------------------- */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = f * 0.25;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${140 + Math.sin(f / 200) * 10}deg,#F8FBFF 0%,#E4F1FF 48%,#D3E8FF 100%)` }}>
      <div style={{ position: "absolute", left: 1150 + Math.sin(f / 110) * 90, top: -260, width: 1000, height: 1000, borderRadius: "50%", background: `radial-gradient(circle, ${accent}, transparent 66%)`, opacity: 0.22 }} />
      <div style={{ position: "absolute", left: -300 + Math.cos(f / 130) * 70, top: 560, width: 900, height: 900, borderRadius: "50%", background: `radial-gradient(circle, ${C.cyan}, transparent 66%)`, opacity: 0.2 }} />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line}66 1px, transparent 1px), linear-gradient(90deg, ${C.line}66 1px, transparent 1px)`,
          backgroundSize: "90px 90px",
          backgroundPosition: `${drift}px ${drift}px`,
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, #000 25%, transparent 78%)",
          maskImage: "radial-gradient(ellipse at 50% 45%, #000 25%, transparent 78%)",
        }}
      />
      {Array.from({ length: 34 }, (_, i) => {
        const x = random(`x${i}`) * 1920;
        const y0 = random(`y${i}`) * 1080;
        const sp = 0.15 + random(`s${i}`) * 0.4;
        const y = (((y0 - f * sp * 2) % 1080) + 1080) % 1080;
        const r = 2 + random(`r${i}`) * 4;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%", background: i % 3 ? C.blue : C.cyan, opacity: 0.25 + random(`o${i}`) * 0.3 }} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------------------- Scene shell + transition ---------------------- */
export const SceneShell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0], CL);
  const sc = interpolate(f, [0, 22], [1.045, 1], { ...CL, easing: Easing.out(Easing.cubic) }) * interpolate(f, [dur - 14, dur], [1, 0.97], CL);
  const sweepX = interpolate(f, [0, 26], [-700, 2500], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: op, transform: `scale(${sc})`, fontFamily: FONT, color: C.ink }}>{children}</AbsoluteFill>
      {f < 28 && (
        <div style={{ position: "absolute", top: -200, left: sweepX, width: 460, height: 1500, transform: "rotate(18deg)", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)", opacity: 0.8 }} />
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------ Reveal ------------------------------ */
type Dir = "up" | "down" | "left" | "right" | "scale" | "none";
export const Reveal: React.FC<{ at: number; out?: number; dir?: Dir; dist?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ at, out, dir = "up", dist = 44, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!Number.isFinite(at) || f < at) return null;
  const hasOut = out !== undefined && Number.isFinite(out);
  if (hasOut && f > out + 12) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } });
  const o = Math.min(1, (f - at) / 8) * (hasOut ? interpolate(f, [out, out + 12], [1, 0], CL) : 1);
  let tx = 0, ty = 0, sc = 1;
  if (dir === "up") ty = (1 - s) * dist;
  if (dir === "down") ty = -(1 - s) * dist;
  if (dir === "left") tx = (1 - s) * dist;
  if (dir === "right") tx = -(1 - s) * dist;
  if (dir === "scale") sc = 0.6 + 0.4 * s;
  return <div style={{ position: "absolute", ...style, opacity: o, transform: `translate(${tx}px,${ty}px) scale(${sc})` }}>{children}</div>;
};

/* ------------------------------ Card ------------------------------ */
export const Card: React.FC<{ w?: number; h?: number; pad?: number; style?: React.CSSProperties; children?: React.ReactNode; ring?: string }> = ({ w, h, pad = 24, style, children, ring }) => (
  <div
    style={{
      width: w, height: h, padding: pad, boxSizing: "border-box", borderRadius: 28,
      background: "rgba(255,255,255,0.95)",
      border: `2px solid ${ring ?? "rgba(31,107,255,0.14)"}`,
      boxShadow: ring ? `0 0 0 6px ${ring}22, 0 18px 50px rgba(20,70,160,0.16)` : "0 18px 50px rgba(20,70,160,0.14), 0 2px 0 rgba(255,255,255,0.9) inset", ...style,
    }}
  >
    {children}
  </div>
);

/* --------------------------- Tech chip (monogram tile) --------------------------- */
const TECH: Record<string, [string, string, string]> = {
  Python: ["Py", "#3776AB", "#5B9BD5"], SQL: ["SQL", "#0B7285", "#22B8CF"], Git: ["Git", "#E8590C", "#FF922B"], GitHub: ["GH", "#24292F", "#57606A"],
  Linux: ["Lx", "#F59F00", "#FFC53D"], "VS Code": ["VS", "#1C7ED6", "#4DABF7"], "Jupyter Notebook": ["Jy", "#E8590C", "#F59F00"],
  NumPy: ["Np", "#4C6EF5", "#74C0FC"], Pandas: ["Pd", "#3B2F8F", "#7C6CE0"], Matplotlib: ["Mp", "#1971C2", "#FF922B"], Seaborn: ["Sb", "#0B7285", "#3BC9DB"], CSV: ["CSV", "#2B8A3E", "#69DB7C"],
  "Scikit-learn": ["sk", "#F76707", "#339AF0"], XGBoost: ["XG", "#1864AB", "#4DABF7"], LightGBM: ["LG", "#2F9E44", "#8CE99A"],
  PyTorch: ["Pt", "#E8590C", "#FA5252"], TensorFlow: ["TF", "#F76707", "#FFA94D"], Keras: ["Ke", "#C92A2A", "#FF6B6B"],
  NLP: ["NLP", "#6741D9", "#9775FA"], OpenCV: ["CV", "#2B8A3E", "#51CF66"], YOLO: ["YO", "#E03131", "#FF8787"], Whisper: ["Wh", "#1098AD", "#66D9E8"], "ROS 2": ["R2", "#1864AB", "#5C7CFA"], "Recommendation Systems": ["Rec", "#C2255C", "#F783AC"],
  LLMs: ["LLM", "#1F6BFF", "#00B8D9"], Transformers: ["Tr", "#5F3DC4", "#9775FA"], "Hugging Face": ["HF", "#F59F00", "#FFD43B"], "OpenAI API": ["OA", "#0CA678", "#38D9A9"], "Gemini API": ["Gm", "#4263EB", "#A5D8FF"],
  Embeddings: ["Em", "#0B7285", "#66D9E8"], RAG: ["RAG", "#D6336C", "#FF8787"], "Vector Databases": ["VDB", "#364FC7", "#748FFC"], LangChain: ["LC", "#2B8A3E", "#8CE99A"], LlamaIndex: ["LI", "#7048E8", "#B197FC"], "Fine-Tuning": ["FT", "#E8590C", "#FFA94D"],
  FAISS: ["FA", "#1971C2", "#74C0FC"], Chroma: ["Ch", "#F59F00", "#FFE066"], Pinecone: ["Pc", "#2B8A3E", "#69DB7C"], Weaviate: ["Wv", "#12B886", "#63E6BE"],
  LangGraph: ["LG", "#1098AD", "#66D9E8"], AutoGen: ["AG", "#1971C2", "#74C0FC"], CrewAI: ["Cr", "#E8590C", "#FFA94D"], MCP: ["MCP", "#5F3DC4", "#845EF7"],
  Flask: ["Fl", "#343A40", "#868E96"], FastAPI: ["FA", "#099268", "#38D9A9"], Docker: ["Dk", "#1C7ED6", "#4DABF7"], AWS: ["AWS", "#F76707", "#FFA94D"], Azure: ["Az", "#1971C2", "#4DABF7"], "Google Cloud": ["GC", "#E03131", "#4DABF7"],
  MLflow: ["ML", "#1971C2", "#4DABF7"], Kubernetes: ["K8", "#3B5BDB", "#748FFC"], "CI/CD": ["CI", "#0B7285", "#3BC9DB"], ChatGPT: ["GPT", "#0CA678", "#38D9A9"], MySQL: ["My", "#00758F", "#F29111"], PostgreSQL: ["Pg", "#336791", "#6C9AC4"], Postman: ["Pm", "#FF6C37", "#FFA94D"], Ollama: ["Ol", "#495057", "#ADB5BD"], Gemini: ["Gm", "#4263EB", "#A5D8FF"],
};
export const Chip: React.FC<{ name: string; label?: string; size?: number; glow?: boolean; dim?: boolean }> = ({ name, label, size = 52, glow, dim }) => {
  const [abbr, c1, c2] = TECH[name] ?? [name.slice(0, 2), C.blue, C.cyan];
  const logo = LOGOS[name];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 20px 10px 10px", borderRadius: 22, background: "rgba(255,255,255,0.92)", border: `2px solid ${glow ? c1 : "rgba(31,107,255,0.14)"}`, boxShadow: glow ? `0 0 0 6px ${c1}26, 0 14px 34px rgba(20,70,160,0.2)` : "0 10px 26px rgba(20,70,160,0.12)", opacity: dim ? 0.45 : 1, whiteSpace: "nowrap" }}>
      {logo ? (
        <Img src={staticFile(logo)} style={{ width: size, height: size, objectFit: "contain" }} />
      ) : (
        <div style={{ width: size, height: size, borderRadius: size * 0.28, background: `linear-gradient(135deg, ${c1}, ${c2})`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: abbr.length > 2 ? size * 0.34 : size * 0.42, letterSpacing: -0.5, textShadow: "0 1px 2px rgba(0,0,0,0.25)" }}>{abbr}</div>
      )}
      <div style={{ fontSize: size * 0.52, fontWeight: 700, color: C.ink }}>{label ?? name}</div>
    </div>
  );
};

export const Pill: React.FC<{ text: string; color?: string; size?: number; solid?: boolean }> = ({ text, color = C.blue, size = 26, solid }) => (
  <div style={{ display: "inline-block", padding: `${size * 0.32}px ${size * 0.8}px`, borderRadius: 999, fontSize: size, fontWeight: 700, whiteSpace: "nowrap", color: solid ? "#fff" : color, background: solid ? color : `${color}14`, border: `2px solid ${color}${solid ? "" : "55"}` }}>{text}</div>
);

/* ------------------------- Heading for stages ------------------------- */
export const StageHeading: React.FC<{ no?: string; title: string; te: string; accent: string }> = ({ no, title, te, accent }) => (
  <Reveal at={2} dir="right" dist={60} style={{ left: 110, top: 52 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      {no && <div style={{ padding: "10px 24px", borderRadius: 999, background: accent, color: "#fff", fontWeight: 800, fontSize: 26, letterSpacing: 3, boxShadow: `0 10px 26px ${accent}55` }}>{no}</div>}
      <div>
        <div style={{ fontSize: 58, fontWeight: 800, letterSpacing: -1, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontSize: 28, fontWeight: 600, color: C.sub, marginTop: 4 }}>{te}</div>
      </div>
    </div>
  </Reveal>
);

/* --------------------------- Arrow (draws itself) --------------------------- */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; color?: string; dur?: number; dashed?: boolean; width?: number; out?: number }> = ({ x1, y1, x2, y2, at, color = C.blue, dur = 18, dashed, width = 5, out }) => {
  const f = useCurrentFrame();
  const p = easeOut(prog(f, at, at + dur));
  if (p <= 0 || (out !== undefined && f > out)) return null;
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hs = 16;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "12 10" : undefined} />
      {p > 0.98 && <polygon points={`${x2},${y2} ${x2 - hs * Math.cos(ang - 0.45)},${y2 - hs * Math.sin(ang - 0.45)} ${x2 - hs * Math.cos(ang + 0.45)},${y2 - hs * Math.sin(ang + 0.45)}`} fill={color} />}
    </svg>
  );
};

/* Pulse used to emphasise a node */
export const pulse = (f: number, period = 40) => 0.5 + 0.5 * Math.sin((f / period) * Math.PI * 2);

/* Inline pop-in (keeps layout space, used inside flex/wrap rows) */
export const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 14, stiffness: 120, mass: 0.6 } });
  return <div style={{ opacity: Math.min(1, Math.max(0, (f - at) / 8)), transform: `scale(${0.8 + 0.2 * s})`, display: "inline-block", ...style }}>{children}</div>;
};
