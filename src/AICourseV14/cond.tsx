import React from "react";
import { MONO } from "./theme";
import { Card, Reveal } from "./ui";

/** small dark code snippet card */
export const Snippet: React.FC<{
  at: number;
  out?: number;
  x: number;
  y: number;
  w: number;
  title?: string;
  lines: React.ReactNode[];
  ring?: string;
  fs?: number;
}> = ({ at, out, x, y, w, title, lines, ring, fs = 28 }) => (
  <Reveal at={at} out={out} dir="up" style={{ left: x, top: y }}>
    <Card w={w} pad={0} ring={ring} style={{ overflow: "hidden", background: "#0F2A5C" }}>
      {title && <div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontSize: 22, fontWeight: 800 }}>{title}</div>}
      <div style={{ padding: "18px 24px", fontFamily: MONO, fontSize: fs, lineHeight: 1.55, color: "#DDEBFF", whiteSpace: "pre" }}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </Card>
  </Reveal>
);

export const K: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ color: c }}>{children}</span>;
export const KW = "#F472B6", STR = "#86EFAC", NUM = "#93C5FD", FN = "#FCD34D", ERR = "#F87171", BUILTIN = "#38BDF8";
