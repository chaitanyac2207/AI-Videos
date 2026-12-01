import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, FONT } from "./theme";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const prog = (f: number, a: number, b: number) => {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], CL);
};
export const easeOut = (x: number) => Easing.out(Easing.cubic)(Math.max(0, Math.min(1, x)));

/* ----------------------------- SFX ----------------------------- */
export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} layout="none">
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/* --------------------------- Background --------------------------- */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = f * 0.25;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.white} 0%, ${C.sky} 55%, ${C.mist} 100%)` }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(31,107,255,0.08) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
          backgroundPosition: `${drift}px ${drift * 0.5}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 800,
          height: 800,
          borderRadius: 400,
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -250,
          left: -150,
          width: 700,
          height: 700,
          borderRadius: 350,
          background: `radial-gradient(circle, ${C.cyan}18 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
    </AbsoluteFill>
  );
};

/* --------------------------- SceneShell --------------------------- */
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
      width: w,
      height: h,
      padding: pad,
      boxSizing: "border-box",
      borderRadius: 28,
      background: "rgba(255,255,255,0.88)",
      border: `2px solid ${ring ?? "rgba(31,107,255,0.14)"}`,
      boxShadow: ring ? `0 16px 48px ${ring}22` : "0 16px 40px rgba(10,31,68,0.06)",
      backdropFilter: "blur(14px)",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------ Pill ------------------------------ */
export const Pill: React.FC<{ text: string; color?: string; size?: number; solid?: boolean; icon?: string }> = ({ text, color = C.blue, size = 28, solid = false, icon }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: `${Math.round(size * 0.28)}px ${Math.round(size * 0.7)}px`,
      borderRadius: 999,
      background: solid ? color : `${color}18`,
      border: solid ? "none" : `2px solid ${color}`,
      color: solid ? "#fff" : color,
      fontSize: size,
      fontWeight: 800,
      fontFamily: FONT,
      lineHeight: 1.25,
      boxShadow: solid ? `0 8px 24px ${color}44` : "none",
    }}
  >
    {icon && <span style={{ fontSize: size * 1.05 }}>{icon}</span>}
    <span>{text}</span>
  </div>
);

/* ------------------------------ Pop ------------------------------ */
export const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 14, stiffness: 120, mass: 0.6 } });
  return <div style={{ opacity: Math.min(1, Math.max(0, (f - at) / 8)), transform: `scale(${0.8 + 0.2 * s})`, display: "inline-block", ...style }}>{children}</div>;
};

/* -------------------------- StageHeading -------------------------- */
export const StageHeading: React.FC<{ title: string; te: string; accent: string; no: string }> = ({ title, te, accent, no }) => (
  <div style={{ position: "absolute", top: 48, left: 110, display: "flex", alignItems: "center", gap: 24, zIndex: 10 }}>
    <div style={{ padding: "8px 20px", borderRadius: 14, background: accent, color: "#fff", fontWeight: 900, fontSize: 24, letterSpacing: 2 }}>{no}</div>
    <div>
      <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>{te}</div>
    </div>
  </div>
);

export const pulse = (f: number, period = 40) => 0.5 + 0.5 * Math.sin((f / period) * Math.PI * 2);
