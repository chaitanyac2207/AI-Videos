import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "./theme";
import { Card, Reveal, prog, pulse } from "./ui";

/** Decision diamond for flowcharts */
export const Diamond: React.FC<{ cx: number; cy: number; size?: number; text: string; color?: string; at: number; out?: number; hot?: boolean }> = ({ cx, cy, size = 210, text, color = C.blue, at, out, hot }) => {
  const f = useCurrentFrame();
  return (
    <Reveal at={at} out={out} dir="scale" style={{ left: cx - size / 2, top: cy - size / 2 }}>
      <div style={{ width: size, height: size, transform: "rotate(45deg)", background: "#fff", border: `6px solid ${color}`, borderRadius: 26, boxShadow: hot ? `0 0 ${16 + 20 * pulse(f, 32)}px ${color}` : `0 14px 30px ${color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: "rotate(-45deg)", textAlign: "center", fontSize: size * 0.15, fontWeight: 900, lineHeight: 1.15, color, width: size * 0.9 }}>{text}</div>
      </div>
    </Reveal>
  );
};

export const FBox: React.FC<{ x: number; y: number; w: number; h: number; text: string; color?: string; at: number; out?: number; fs?: number }> = ({ x, y, w, h, text, color = C.green, at, out, fs = 30 }) => (
  <Reveal at={at} out={out} dir="up" style={{ left: x, top: y }}>
    <div style={{ width: w, height: h, borderRadius: 22, background: `${color}18`, border: `5px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: fs, fontWeight: 900, color, padding: 10, boxSizing: "border-box", lineHeight: 1.15 }}>{text}</div>
  </Reveal>
);

export const TF: React.FC<{ x: number; y: number; ok: boolean; at: number; out?: number }> = ({ x, y, ok, at, out }) => (
  <Reveal at={at} out={out} dir="scale" style={{ left: x, top: y }}><div style={{ padding: "4px 18px", borderRadius: 999, background: ok ? C.green : C.rose, color: "#fff", fontSize: 26, fontWeight: 900 }}>{ok ? "True" : "False"}</div></Reveal>
);

/** terminal-style "program run" result card; rows type in one after another */
export const RunCard: React.FC<{ at: number; out?: number; x: number; y: number; w: number; h: number; title: string; rows: { t: string; c?: string; ans?: string }[]; ring?: string; fs?: number }> = ({ at, out, x, y, w, h, title, rows, ring, fs = 30 }) => {
  const f = useCurrentFrame();
  return (
    <Reveal at={at} out={out} dir="up" style={{ left: x, top: y }}>
      <Card w={w} h={h} pad={0} ring={ring} style={{ overflow: "hidden", background: "#0F2A5C" }}>
        <div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontSize: 22, fontWeight: 800 }}>{title}</div>
        <div style={{ padding: "16px 26px", fontFamily: MONO, fontSize: fs, lineHeight: 1.5, color: "#DDEBFF", whiteSpace: "pre" }}>
          {rows.map((r, i) => {
            const a = at + 12 + i * 11;
            const op = prog(f, a, a + 8);
            return <div key={i} style={{ opacity: op, color: r.c ?? "#DDEBFF", fontWeight: r.c ? 800 : 500, minHeight: fs * 1.5 }}>{r.t}{r.ans && <span style={{ color: "#67E8F9", fontWeight: 800 }}>{r.ans}</span>}</div>;
          })}
        </div>
      </Card>
    </Reveal>
  );
};

/** small dark code snippet card */
export const Snippet: React.FC<{ at: number; out?: number; x: number; y: number; w: number; title?: string; lines: React.ReactNode[]; ring?: string; fs?: number }> = ({ at, out, x, y, w, title, lines, ring, fs = 28 }) => (
  <Reveal at={at} out={out} dir="up" style={{ left: x, top: y }}>
    <Card w={w} pad={0} ring={ring} style={{ overflow: "hidden", background: "#0F2A5C" }}>
      {title && <div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontSize: 22, fontWeight: 800 }}>{title}</div>}
      <div style={{ padding: "18px 24px", fontFamily: MONO, fontSize: fs, lineHeight: 1.55, color: "#DDEBFF", whiteSpace: "pre" }}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div>
    </Card>
  </Reveal>
);

export const K: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ color: c }}>{children}</span>;
export const KW = "#F9A8D4", STR = "#86EFAC", NUM = "#93C5FD", FN = "#FCD34D";
