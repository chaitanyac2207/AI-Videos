import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { C, FONT, MONO } from "./theme";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const prog = (f: number, a: number, b: number) =>
  b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], CL);
export const easeOut = (x: number) => Easing.out(Easing.cubic)(Math.max(0, Math.min(1, x)));
export const pulse = (f: number, period = 36) => 0.5 + 0.5 * Math.sin((f / period) * Math.PI * 2);

/* ----------------------------- SFX ----------------------------- */
export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.45 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} premountFor={90} style={{ pointerEvents: "none" }}>
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/* --------------------------- Light Background --------------------------- */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = f * 0.22;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(155deg, #FFFFFF 0%, #F5F7FA 55%, #EFF6FF 100%)` }}>
      <div
        style={{
          position: "absolute",
          left: 1200 + Math.sin(f / 120) * 80,
          top: -280,
          width: 960,
          height: 960,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}, transparent 68%)`,
          opacity: 0.08,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -260 + Math.cos(f / 140) * 60,
          top: 600,
          width: 860,
          height: 860,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.cyan}, transparent 68%)`,
          opacity: 0.07,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.border}44 1px, transparent 1px), linear-gradient(90deg, ${C.border}44 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
          backgroundPosition: `${drift}px ${drift}px`,
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, #000 30%, transparent 82%)",
          maskImage: "radial-gradient(ellipse at 50% 45%, #000 30%, transparent 82%)",
        }}
      />
      {Array.from({ length: 20 }, (_, i) => {
        const x = random(`x${i}`) * 1920;
        const y0 = random(`y${i}`) * 1080;
        const sp = 0.12 + random(`s${i}`) * 0.28;
        const y = (((y0 - f * sp * 2) % 1080) + 1080) % 1080;
        const r = 2 + random(`r${i}`) * 3.5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: "50%",
              background: i % 3 ? C.blue : C.violet,
              opacity: 0.14 + random(`o${i}`) * 0.15,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------------- Scene shell ---------------------- */
export const SceneShell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0], CL);
  const sc =
    interpolate(f, [0, 15], [1.02, 1], { ...CL, easing: Easing.out(Easing.cubic) }) *
    interpolate(f, [dur - 12, dur], [1, 0.98], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: op, transform: `scale(${sc})`, fontFamily: FONT, color: C.ink }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------ Reveal & Pop ------------------------------ */
type Dir = "up" | "down" | "left" | "right" | "scale" | "none";
export const Reveal: React.FC<{
  at: number;
  out?: number;
  dir?: Dir;
  dist?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ at, out, dir = "up", dist = 36, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  if (out !== undefined && f > out + 12) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 18, stiffness: 120, mass: 0.7 } });
  const o = Math.min(1, (f - at) / 10) * (out !== undefined ? interpolate(f, [out, out + 12], [1, 0], CL) : 1);
  let tx = 0,
    ty = 0,
    sc = 1;
  if (dir === "up") ty = (1 - s) * dist;
  if (dir === "down") ty = -(1 - s) * dist;
  if (dir === "left") tx = (1 - s) * dist;
  if (dir === "right") tx = -(1 - s) * dist;
  if (dir === "scale") sc = 0.78 + 0.22 * s;
  return (
    <div style={{ position: "absolute", ...style, opacity: o, transform: `translate(${tx}px,${ty}px) scale(${sc})` }}>
      {children}
    </div>
  );
};

export const Pop: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 14, stiffness: 150, mass: 0.6 } });
  return <div style={{ opacity: Math.min(1, (f - at) / 6), transform: `scale(${0.82 + 0.18 * s})` }}>{children}</div>;
};

/* ------------------------------ Card ------------------------------ */
export const Card: React.FC<{
  w?: number;
  h?: number;
  pad?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ring?: string;
  bg?: string;
}> = ({ w, h, pad = 22, style, children, ring, bg }) => (
  <div
    style={{
      width: w,
      height: h,
      padding: pad,
      boxSizing: "border-box",
      borderRadius: 16,
      background: bg ?? C.white,
      border: `2px solid ${ring ?? C.border}`,
      boxShadow: ring
        ? `0 0 0 4px ${ring}18, 0 12px 28px rgba(15, 23, 42, 0.08)`
        : "0 8px 22px rgba(15, 23, 42, 0.05)",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------ Callout ------------------------------ */
type CalloutKind = "idea" | "predict" | "try" | "trap" | "check" | "remember" | "advanced";
const CALLOUT_MAP: Record<CalloutKind, { icon: string; label: string; bg: string; ink: string; border: string }> = {
  idea: { icon: "💡", label: "IDEA", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.blue },
  predict: { icon: "🧠", label: "PAUSE & PREDICT", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
  try: { icon: "🔧", label: "TRY IT", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.cyan },
  trap: { icon: "⚠", label: "TRAP", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  check: { icon: "✅", label: "CHECK", bg: C.tintOkBg, ink: C.tintOkInk, border: C.green },
  remember: { icon: "📌", label: "REMEMBER", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  advanced: { icon: "🚀", label: "ADVANCED", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
};

export const Callout: React.FC<{
  kind: CalloutKind;
  title?: string;
  children: React.ReactNode;
  w?: number;
  style?: React.CSSProperties;
}> = ({ kind, title, children, w, style }) => {
  const m = CALLOUT_MAP[kind];
  return (
    <div
      style={{
        width: w,
        padding: "15px 20px",
        borderRadius: 12,
        background: m.bg,
        border: `2px solid ${m.border}`,
        color: m.ink,
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 800, letterSpacing: 0.5, marginBottom: 4 }}>
        <span>{m.icon}</span>
        <span>{title ? `${m.label}: ${title}` : m.label}</span>
      </div>
      <div style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.38 }}>{children}</div>
    </div>
  );
};

export const Pill: React.FC<{ text: string; color?: string; size?: number; solid?: boolean }> = ({
  text,
  color = C.blue,
  size = 22,
  solid,
}) => (
  <div
    style={{
      display: "inline-block",
      padding: `${Math.round(size * 0.28)}px ${Math.round(size * 0.72)}px`,
      borderRadius: 999,
      fontSize: size,
      fontWeight: 700,
      whiteSpace: "nowrap",
      color: solid ? "#FFFFFF" : color,
      background: solid ? color : `${color}12`,
      border: `2px solid ${color}${solid ? "" : "44"}`,
    }}
  >
    {text}
  </div>
);

/* ------------------------- Single-line Locked StageHeading ------------------------- */
export const StageHeading: React.FC<{ no?: string; title: string; te: string; accent: string; right?: string }> = ({
  no,
  title,
  te,
  accent,
  right,
}) => {
  const titleSize = title.length > 42 ? 42 : title.length > 34 ? 46 : 52;
  return (
    <Reveal at={2} dir="right" dist={48} style={{ left: 96, top: 42, width: 1728 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, minWidth: 0 }}>
          {no && (
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 12,
                background: accent,
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: 1.4,
                whiteSpace: "nowrap",
                flex: "none",
              }}
            >
              {no}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: titleSize, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.08, color: C.ink, whiteSpace: "nowrap" }}>
              {title}
            </div>
            <div style={{ fontSize: 25, fontWeight: 600, color: C.sub, marginTop: 4, whiteSpace: "nowrap" }}>{te}</div>
          </div>
        </div>
        {right && (
          <div style={{ flex: "none" }}>
            <Pill text={right} color={accent} size={22} />
          </div>
        )}
      </div>
    </Reveal>
  );
};

/* ------------------------- Term Box Component ------------------------- */
export const TermBox: React.FC<{
  term: string;
  meaning: string;
  analogy: string;
  limit: string;
  example: string;
  again: string;
  w?: number;
}> = ({ term, meaning, analogy, limit, example, again, w = 820 }) => (
  <Card w={w} ring={C.blue} pad={18} bg={C.white}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `2px solid ${C.border}`, paddingBottom: 8, marginBottom: 10 }}>
      <div style={{ fontSize: 25, fontWeight: 800, color: C.blue }}>📘 TERM: {term}</div>
      <Pill text="Plain Words" color={C.cyan} size={17} />
    </div>
    <div style={{ display: "grid", gap: 8, fontSize: 20, lineHeight: 1.35, color: C.ink }}>
      <div>
        <strong style={{ color: C.blue }}>Meaning:</strong> {meaning}
      </div>
      <div>
        <strong style={{ color: C.cyan }}>Everyday Picture:</strong> {analogy}
      </div>
      <div style={{ background: C.tintWarnBg, color: C.tintWarnInk, padding: "6px 10px", borderRadius: 8, fontSize: 18 }}>
        <strong>⚠ Key Note:</strong> {limit}
      </div>
      <div style={{ background: C.codeBg, padding: "6px 10px", borderRadius: 8, fontFamily: MONO, fontVariantLigatures: "none", fontSize: 18, color: C.ink }}>
        <strong>Example:</strong> {example}
      </div>
      <div style={{ fontSize: 18, color: C.sub }}>
        <strong>🔁 Meet Again:</strong> {again}
      </div>
    </div>
  </Card>
);

/* ------------------------- Light Modern VS Code / Terminal Block ------------------------- */
export const LightCodeBox: React.FC<{
  file: string;
  lines: string[];
  activeLine?: number;
  terminal?: string[];
  termHeader?: string;
  badge?: string;
  w?: number;
  fs?: number;
}> = ({ file, lines, activeLine, terminal, termHeader = "TERMINAL — REAL OUTPUT", badge = "VS Code: Light Modern", w = 840, fs = 20 }) => (
  <Card w={w} pad={0} ring={C.border} style={{ overflow: "hidden" }}>
    <div style={{ background: C.surface, borderBottom: `2px solid ${C.border}`, padding: "8px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 11, height: 11, borderRadius: 6, background: "#EF4444", display: "inline-block" }} />
        <span style={{ width: 11, height: 11, borderRadius: 6, background: "#F59E0B", display: "inline-block" }} />
        <span style={{ width: 11, height: 11, borderRadius: 6, background: "#10B981", display: "inline-block" }} />
        <span style={{ marginLeft: 8, fontFamily: MONO, fontSize: 19, fontWeight: 700, color: C.ink, whiteSpace: "nowrap" }}>{file}</span>
      </div>
      <Pill text={badge} size={16} color={C.sub} />
    </div>
    {lines.length > 0 && (
      <div style={{ background: C.white, padding: "8px 0", fontFamily: MONO, fontVariantLigatures: "none", fontSize: fs, lineHeight: 1.42 }}>
        {lines.map((ln, idx) => {
          const lineNo = idx + 1;
          const hl = activeLine === lineNo;
          return (
            <div key={idx} style={{ display: "flex", alignItems: "center", background: hl ? "#FEF3C7" : "transparent", borderLeft: `5px solid ${hl ? C.amber : "transparent"}`, padding: "1px 14px" }}>
              <span style={{ width: 34, color: hl ? C.amber : C.sub, fontWeight: hl ? 800 : 500, userSelect: "none", fontSize: fs - 3 }}>{hl ? "▶" : lineNo}</span>
              <span style={{ color: C.ink, fontWeight: hl ? 700 : 500, whiteSpace: "pre" }}>{ln}</span>
            </div>
          );
        })}
      </div>
    )}
    {terminal && (
      <div style={{ background: C.codeBg, borderTop: lines.length > 0 ? `2px solid ${C.border}` : "none", padding: "9px 16px", fontFamily: MONO, fontVariantLigatures: "none", fontSize: fs - 1.5, color: C.ink, lineHeight: 1.38 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginBottom: 4 }}>{termHeader}</div>
        {terminal.map((tl, idx) => (
          <div
            key={idx}
            style={{
              color:
                tl.includes("Error") || tl.includes("Traceback") || tl.includes("^") || tl.includes("Did you mean")
                  ? C.rose
                  : tl.startsWith("OK:") || tl.includes("True") || tl.startsWith("Total:")
                    ? C.green
                    : C.ink,
              fontWeight: 600,
              whiteSpace: "pre",
            }}
          >
            {tl}
          </div>
        ))}
      </div>
    )}
  </Card>
);

/* ------------------------- Step-by-Step Trace Table ------------------------- */
export const TraceTable: React.FC<{
  title?: string;
  headers: string[];
  rows: (string | number)[][];
  activeRow?: number;
  w?: number;
  fs?: number;
}> = ({ title = "🔍 Step-by-Step Trace Table", headers, rows, activeRow, w = 880, fs = 18 }) => (
  <Card w={w} pad={14} bg={C.white}>
    <div style={{ fontSize: 22, fontWeight: 800, color: C.blue, marginBottom: 8 }}>{title}</div>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: fs, fontFamily: FONT }}>
      <thead>
        <tr style={{ background: C.surface, color: C.ink, textAlign: "left" }}>
          {headers.map((h) => (
            <th key={h} style={{ padding: "6px 10px", borderBottom: `2px solid ${C.border}` }}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ridx) => {
          const hl = activeRow === ridx;
          return (
            <tr key={ridx} style={{ background: hl ? "#FEF3C7" : "transparent", fontWeight: hl ? 700 : 500, color: C.ink }}>
              {r.map((cell, cidx) => (
                <td key={cidx} style={{ padding: "6px 10px", borderBottom: `1px solid ${C.border}`, fontFamily: cidx >= headers.length - 1 ? MONO : FONT, fontVariantLigatures: "none" }}>
                  {cell}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  </Card>
);
