import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, FONT } from "./theme";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const prog = (f: number, a: number, b: number) =>
  b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], CL);
export const easeOut = (x: number) => Easing.out(Easing.cubic)(Math.max(0, Math.min(1, x)));

/* ----------------------------- SFX ----------------------------- */
export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} premountFor={90} style={{ pointerEvents: "none" }}>
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/* --------------------------- Clean Light Background --------------------------- */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = f * 0.16;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(155deg, #FFFFFF 0%, #F5F7FA 60%, #EFF6FF 100%)` }}>
      <div
        style={{
          position: "absolute",
          left: 1220 + Math.sin(f / 140) * 70,
          top: -280,
          width: 940,
          height: 940,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}, transparent 68%)`,
          opacity: 0.07,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.border}33 1px, transparent 1px), linear-gradient(90deg, ${C.border}33 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
          backgroundPosition: `${drift}px ${drift}px`,
          WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, #000 28%, transparent 82%)",
          maskImage: "radial-gradient(ellipse at 50% 45%, #000 28%, transparent 82%)",
        }}
      />
      {Array.from({ length: 16 }, (_, i) => {
        const x = random(`x${i}`) * 1920;
        const y0 = random(`y${i}`) * 1080;
        const sp = 0.08 + random(`s${i}`) * 0.22;
        const y = (((y0 - f * sp * 2) % 1080) + 1080) % 1080;
        const r = 2 + random(`r${i}`) * 3;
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
              opacity: 0.12 + random(`o${i}`) * 0.12,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------------- Scene Shell ---------------------- */
export const SceneShell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 14, dur - 14, dur], [0, 1, 1, 0], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: op, fontFamily: FONT, color: C.ink }}>{children}</AbsoluteFill>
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
}> = ({ at, out, dir = "up", dist = 32, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  if (out !== undefined && f > out + 12) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 20, stiffness: 110, mass: 0.7 } });
  const o = Math.min(1, (f - at) / 10) * (out !== undefined ? interpolate(f, [out, out + 12], [1, 0], CL) : 1);
  let tx = 0,
    ty = 0,
    sc = 1;
  if (dir === "up") ty = (1 - s) * dist;
  if (dir === "down") ty = -(1 - s) * dist;
  if (dir === "left") tx = (1 - s) * dist;
  if (dir === "right") tx = -(1 - s) * dist;
  if (dir === "scale") sc = 0.82 + 0.18 * s;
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
  const s = spring({ frame: f - at, fps, config: { damping: 16, stiffness: 140, mass: 0.65 } });
  return <div style={{ opacity: Math.min(1, (f - at) / 8), transform: `scale(${0.86 + 0.14 * s})` }}>{children}</div>;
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
}> = ({ w, h, pad = 26, style, children, ring, bg }) => (
  <div
    style={{
      width: w,
      height: h,
      padding: pad,
      boxSizing: "border-box",
      borderRadius: 18,
      background: bg ?? C.white,
      border: `2.5px solid ${ring ?? C.border}`,
      boxShadow: ring ? `0 0 0 4px ${ring}18, 0 12px 28px rgba(15, 23, 42, 0.07)` : "0 8px 22px rgba(15, 23, 42, 0.05)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{ text: string; color?: string; size?: number; solid?: boolean }> = ({
  text,
  color = C.blue,
  size = 24,
  solid,
}) => (
  <div
    style={{
      display: "inline-block",
      padding: `${Math.round(size * 0.28)}px ${Math.round(size * 0.72)}px`,
      borderRadius: 999,
      fontSize: size,
      fontWeight: 800,
      whiteSpace: "nowrap",
      color: solid ? "#FFFFFF" : color,
      background: solid ? color : `${color}14`,
      border: `2px solid ${color}${solid ? "" : "44"}`,
    }}
  >
    {text}
  </div>
);

/* ------------------------- Short Locked Slide Heading (<= 6 words, 56px+) ------------------------- */
export const StageHeading: React.FC<{ no?: string; title: string; accent: string; right?: string }> = ({
  no,
  title,
  accent,
  right,
}) => (
  <Reveal at={2} dir="right" dist={42} style={{ left: 96, top: 46, width: 1728 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, minWidth: 0 }}>
        {no && (
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              background: accent,
              color: "#FFFFFF",
              fontWeight: 900,
              fontSize: 24,
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
              flex: "none",
            }}
          >
            {no}
          </div>
        )}
        <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: -0.9, lineHeight: 1.08, color: C.ink, whiteSpace: "nowrap" }}>
          {title}
        </div>
      </div>
      {right && (
        <div style={{ flex: "none" }}>
          <Pill text={right} color={accent} size={24} />
        </div>
      )}
    </div>
  </Reveal>
);

/* ------------------------- Callout (with Icon + Label) ------------------------- */
type CalloutKind = "idea" | "predict" | "try" | "trap" | "check" | "remember" | "advanced";
const CALLOUT_MAP: Record<CalloutKind, { icon: string; label: string; bg: string; ink: string; border: string }> = {
  idea: { icon: "💡", label: "IDEA", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.blue },
  predict: { icon: "🧠", label: "PREDICT", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
  try: { icon: "⏸️", label: "TRY IT", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  trap: { icon: "⚠", label: "CAREFUL", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  check: { icon: "✅", label: "CHECK", bg: C.tintOkBg, ink: C.tintOkInk, border: C.green },
  remember: { icon: "📌", label: "REMEMBER", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.blue },
  advanced: { icon: "🚀", label: "GO DEEPER", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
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
    <div style={{ width: w, padding: "20px 26px", borderRadius: 14, background: m.bg, border: `2.5px solid ${m.border}`, color: m.ink, boxSizing: "border-box", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 900, letterSpacing: 0.5, marginBottom: 6 }}>
        <span>{m.icon}</span>
        <span>{title ? `${m.label}: ${title}` : m.label}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.38 }}>{children}</div>
    </div>
  );
};

/* ------------------------- Rule A5 Step-by-Step Build Item (36px+, highlight #FEF3C7 & dim rest) ------------------------- */
export type BuildStepItem = {
  at: number;
  icon: string;
  text: string;
  tag?: string;
};

export const BuildList: React.FC<{
  items: BuildStepItem[];
  accent?: string;
  w?: number;
  endFrame?: number;
}> = ({ items, accent = C.blue, w = 1728, endFrame = 999999 }) => {
  const f = useCurrentFrame();
  // Find latest item visible right now
  let activeIdx = -1;
  items.forEach((it, idx) => {
    if (f >= it.at) activeIdx = idx;
  });

  return (
    <div style={{ width: w, display: "grid", gap: 22 }}>
      {items.map((it, idx) => {
        if (f < it.at || f > endFrame) return null;
        const isCurrent = idx === activeIdx;
        return (
          <Pop key={it.text} at={it.at}>
            <div
              style={{
                padding: "26px 32px",
                borderRadius: 18,
                background: isCurrent ? C.hlBg : C.white,
                border: `3px solid ${isCurrent ? C.amber : C.border}`,
                boxShadow: isCurrent ? `0 12px 30px rgba(180, 83, 9, 0.14)` : "0 4px 12px rgba(15, 23, 42, 0.04)",
                opacity: isCurrent ? 1 : 0.65,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ fontSize: 38 }}>{it.icon}</span>
                <span style={{ fontSize: 38, fontWeight: 800, color: isCurrent ? C.ink : C.sub, lineHeight: 1.32 }}>
                  {it.text}
                </span>
              </div>
              {it.tag && <Pill text={it.tag} color={isCurrent ? C.amber : accent} size={22} />}
            </div>
          </Pop>
        );
      })}
    </div>
  );
};

/* ------------------------- Try-It Card (NO timer, NO countdown — v4 Rule A5) ------------------------- */
export const PauseCard: React.FC<{
  at: number;
  seconds?: number;
  prompt: string;
  hint?: string;
}> = ({ at, prompt, hint }) => {
  const f = useCurrentFrame();
  if (f < at) return null;

  return (
    <Pop at={at}>
      <Card w={1728} ring={C.amber} bg={C.hlBg} pad={42}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
          <Pill text="⏸️ TRY-IT CARD · PAUSE &amp; THINK" size={28} color={C.amber} solid />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Pill text="Show Answer" size={24} color={C.blue} />
            <Pill text="Next" size={24} color={C.green} />
            <Pill text="NO TIMER" size={24} color={C.amber} />
          </div>
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.35, marginBottom: hint ? 20 : 0 }}>
          {prompt}
        </div>
        {hint && (
          <div style={{ fontSize: 30, fontWeight: 700, color: C.tintWarnInk }}>
            💡 {hint}
          </div>
        )}
      </Card>
    </Pop>
  );
};
