import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "./theme";
import { prog } from "./ui";
import { TL, Term, Win } from "./mock";

const TOK = /("[^"]*"?|\b(?:print|type)\b|\b(?:and|or|not)\b|\b\d+(?:\.\d+)?\b|#.*$)/;
export const PyCode: React.FC<{ text: string; hl?: boolean; dim?: boolean; lh?: number; hc?: string }> = ({ text, hl, dim, lh = 46, hc = C.cyan }) => (
  <div style={{ background: hl ? `${hc}38` : "transparent", borderLeft: `5px solid ${hl ? hc : "transparent"}`, paddingLeft: 12, whiteSpace: "pre", height: lh, lineHeight: `${lh}px`, opacity: dim ? 0.55 : 1 }}>
    {text.split(TOK).map((p, i) => <span key={i} style={{ color: p.startsWith('"') ? "#86EFAC" : p === "print" || p === "type" ? "#FCD34D" : p === "and" || p === "or" || p === "not" ? "#F9A8D4" : /^\d/.test(p) ? "#93C5FD" : p.startsWith("#") ? "#6E8FC9" : "#DDEBFF" }}>{p}</span>)}
    {text.length === 0 && " "}
  </div>
);

export type Seg = { from: number; to: number; upto: number };
export type Hl = { line: number; from: number; to: number; color?: string };
export type Override = { line: number; at: number; text: string };
export type TermSet = { at: number; lines: TL[] };

export const CodeStage: React.FC<{ file: string; code: string[]; typing: Seg[]; hl?: Hl[]; term?: TermSet[]; w?: number; h?: number; fs?: number; lh?: number; edits?: Override[] }> = ({ file, code, typing, hl = [], term = [], w = 1700, h = 580, fs = 34, lh = 46, edits = [] }) => {
  const f = useCurrentFrame();
  const rows: { text: string; idx: number }[] = [];
  let start = 0, typingNow = false;
  for (const seg of typing) {
    const segLines = code.slice(start, seg.upto);
    const total = segLines.reduce((a, l) => a + l.length + 1, 0);
    const n = Math.floor(prog(f, seg.from, seg.to) * total);
    if (f >= seg.from && f < seg.to) typingNow = true;
    let cum = 0;
    segLines.forEach((l, k) => {
      if (f >= seg.from && cum <= n) rows.push({ text: l.slice(0, Math.max(0, n - cum)), idx: start + k });
      cum += l.length + 1;
    });
    start = seg.upto;
  }
  for (const r of rows) { const o = [...edits].reverse().find((e) => e.line === r.idx && f >= e.at); if (o) r.text = o.text; }
  const maxVis = Math.floor((h - 46 - 46 - 24) / lh);
  const act = hl.filter((x) => f >= x.from && f < x.to);
  const pos = act.length ? rows.findIndex((r) => r.idx === act[0].line) : -1;
  const lastOff = Math.max(0, rows.length - maxVis);
  const offLines = pos >= 0 ? Math.min(lastOff, Math.max(0, pos - Math.floor(maxVis / 2) + 1)) : lastOff;
  const off = offLines * lh;
  const activeTerm = [...term].reverse().find((t) => f >= t.at);
  const hlOf = (idx: number) => hl.find((x) => x.line === idx && f >= x.from && f < x.to);
  return (
    <Win title={`Visual Studio Code — ${file}`} w={w} h={h} dark>
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        <div style={{ width: 66, background: "#0A1D45", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 16, flex: "none" }}>{["📁", "🔍", "🌿", "▶️", "🧩"].map((e, i) => <div key={e} style={{ fontSize: 28, width: 46, height: 46, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: i === 0 ? "#1F6BFF55" : "transparent", border: i === 0 ? `2px solid ${C.cyan}` : "2px solid transparent" }}>{e}</div>)}</div>
        <div style={{ flex: 1.08, display: "flex", flexDirection: "column", minWidth: 0, borderRight: "3px solid #14306B" }}>
          <div style={{ height: 46, background: "#0B2150", display: "flex", alignItems: "flex-end", flex: "none" }}><div style={{ padding: "8px 22px", background: "#0F2A5C", borderTop: `3px solid ${C.cyan}`, color: "#fff", fontFamily: MONO, fontSize: 22 }}>🐍 {file}</div></div>
          <div style={{ flex: 1, overflow: "hidden", padding: "12px 6px", fontFamily: MONO, fontSize: fs, color: "#DDEBFF" }}>
            <div style={{ transform: `translateY(${-off}px)` }}>
              {rows.map((r, i) => <div key={r.idx} style={{ position: "relative" }}><PyCode text={r.text} hl={!!hlOf(r.idx)} hc={hlOf(r.idx)?.color} lh={lh} />{typingNow && i === rows.length - 1 && f % 30 < 18 && <span style={{ position: "absolute", left: 17 + r.text.length * fs * 0.6, top: (lh - 34) / 2, width: 3, height: 34, background: C.cyan }} />}</div>)}
            </div>
          </div>
        </div>
        <div style={{ flex: 0.92, display: "flex", flexDirection: "column", minWidth: 0, background: "#0A1D45" }}>
          <div style={{ height: 46, display: "flex", alignItems: "center", padding: "0 20px", fontSize: 18, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", flex: "none", borderBottom: "2px solid #14306B" }}>TERMINAL · PowerShell</div>
          <div style={{ flex: 1, overflow: "hidden" }}>{activeTerm && <Term bare lines={activeTerm.lines} w={800} h={h - 92} prompt="PS C:\AI-Engineer-Course>" size={30} maxLines={Math.floor((h - 92 - 40) / 48)} />}</div>
        </div>
      </div>
    </Win>
  );
};

/** helper to build output lines that appear one after another */
export const outLines = (texts: string[], at: number, gap = 7, kind: TL["kind"] = "ok"): TL[] => texts.map((t, i) => ({ t, at: at + i * gap, kind }));
