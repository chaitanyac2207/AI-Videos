import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "./theme";
import { prog } from "./ui";

export const on = (f: number, a: number, b = 1e9) => f >= a && f < b;
export const typed = (text: string, f: number, at: number, dur?: number) =>
  text.slice(0, Math.floor(prog(f, at, at + (dur ?? Math.max(14, text.length * 2))) * text.length));

/* --------------------------- window chrome --------------------------- */
export const Win: React.FC<{ title: string; w: number; h: number; dark?: boolean; children?: React.ReactNode; style?: React.CSSProperties }> = ({ title, w, h, dark, children, style }) => (
  <div style={{ width: w, height: h, borderRadius: 18, overflow: "hidden", background: dark ? "#0F2A5C" : "#fff", border: `2px solid ${C.line}`, boxShadow: "0 24px 60px rgba(20,70,160,0.22)", display: "flex", flexDirection: "column", ...style }}>
    <div style={{ height: 46, background: dark ? "#0B2150" : C.mist, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", flex: "none" }}>
      {[C.rose, C.amber, C.green].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
      <div style={{ marginLeft: 12, fontSize: 21, fontWeight: 700, color: dark ? "#9CC1FF" : C.sub, fontFamily: dark ? MONO : undefined }}>{title}</div>
    </div>
    <div style={{ flex: 1, position: "relative", minHeight: 0 }}>{children}</div>
  </div>
);

/* ------------------------------ terminal ------------------------------ */
export type TL = { t: string; at: number; kind?: "cmd" | "out" | "ok" | "err" | "dim" | "ask"; ans?: string; ansAt?: number };
export const Term: React.FC<{ lines: TL[]; w?: number | string; h: number; prompt: string; title?: string; size?: number; bare?: boolean; maxLines?: number }> = ({ lines, w = "100%", h, prompt, title = "Windows PowerShell", size = 22, bare, maxLines }) => {
  const f = useCurrentFrame();
  const col = { cmd: "#FFFFFF", out: "#DDEBFF", ok: "#4ADE80", err: "#F87171", dim: "#7C9CD6", ask: "#DDEBFF" } as const;
  const body = (
    <div style={{ padding: "16px 20px", fontFamily: MONO, fontSize: size, lineHeight: 1.5, color: "#DDEBFF", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
      {lines.filter((l) => f >= l.at).slice(maxLines ? -maxLines : 0).map((l, i, arr) => {
        const k = l.kind ?? "out";
        if (k === "ask") {
          const aAt = l.ansAt ?? l.at + 30;
          const ans = l.ans ? typed(l.ans, f, aAt, Math.max(12, l.ans.length * 3)) : "";
          const waiting = !l.ans || ans.length < l.ans.length;
          return <div key={i} style={{ color: col.ask }}>{l.t}<span style={{ color: "#67E8F9", fontWeight: 800 }}>{ans}</span>{waiting && f % 30 < 18 && <span style={{ color: C.cyan }}>▍</span>}</div>;
        }
        const txt = k === "cmd" ? typed(l.t, f, l.at) : l.t;
        const typing = k === "cmd" && txt.length < l.t.length;
        const last = i === arr.length - 1;
        return <div key={i} style={{ color: col[k], fontWeight: k === "ok" || k === "err" ? 800 : 500 }}>{k === "cmd" && <span style={{ color: "#7DD3FC" }}>{prompt} </span>}{txt}{(typing || (last && k === "cmd" && f % 30 < 18)) && <span style={{ color: C.cyan }}>▍</span>}</div>;
      })}
    </div>
  );
  return bare ? <div style={{ width: w, height: h, background: "#0F2A5C", overflow: "hidden" }}>{body}</div> : <Win title={title} w={typeof w === "number" ? w : 800} h={h} dark>{body}</Win>;
};
