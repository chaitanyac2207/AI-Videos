import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "./theme";
import { prog, pulse } from "./ui";

export const on = (f: number, a: number, b = 1e9) => f >= a && f < b;
export const typed = (text: string, f: number, at: number, dur?: number) => text.slice(0, Math.floor(prog(f, at, at + (dur ?? Math.max(14, text.length * 2))) * text.length));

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

export const Browser: React.FC<{ url: string; at: number; w: number; h: number; children?: React.ReactNode }> = ({ url, at, w, h, children }) => {
  const f = useCurrentFrame();
  return (
    <Win title="Web Browser" w={w} h={h}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 62, background: "#F3F8FF", borderBottom: `2px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 20px", gap: 14 }}>
        <div style={{ fontSize: 26, color: C.sub }}>←  →  ⟳</div>
        <div style={{ flex: 1, height: 40, borderRadius: 20, background: "#fff", border: `2px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 18px", fontSize: 24, fontFamily: MONO, color: C.ink }}>🔒 {typed(url, f, at, 40)}{f % 30 < 16 && f < at + 44 ? "▍" : ""}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 62, bottom: 0, overflow: "hidden" }}>{children}</div>
    </Win>
  );
};

/* ------------------------------ terminal ------------------------------ */
export type TL = { t: string; at: number; kind?: "cmd" | "out" | "ok" | "dim" | "ask"; ans?: string; ansAt?: number };
export const Term: React.FC<{ lines: TL[]; w: number; h: number; prompt: string; title?: string; size?: number; bare?: boolean; maxLines?: number }> = ({ lines, w, h, prompt, title = "Windows PowerShell", size = 30, bare, maxLines }) => {
  const f = useCurrentFrame();
  const col = { cmd: "#FFFFFF", out: "#DDEBFF", ok: "#4ADE80", dim: "#7C9CD6", ask: "#DDEBFF" } as const;
  const body = (
    <div style={{ padding: "20px 28px", fontFamily: MONO, fontSize: size, lineHeight: 1.6, color: "#DDEBFF", whiteSpace: "pre-wrap" }}>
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
        return <div key={i} style={{ color: col[k], fontWeight: k === "ok" ? 800 : 500 }}>{k === "cmd" && <span style={{ color: "#7DD3FC" }}>{prompt} </span>}{txt}{(typing || (last && k === "cmd" && f % 30 < 18)) && <span style={{ color: C.cyan }}>▍</span>}</div>;
      })}
    </div>
  );
  return bare ? <div style={{ width: w, height: h, background: "#0F2A5C", overflow: "hidden" }}>{body}</div> : <Win title={title} w={w} h={h} dark>{body}</Win>;
};

/* ---------------------------- python code view ---------------------------- */
export const PyLine: React.FC<{ text: string; hl?: boolean }> = ({ text, hl }) => (
  <div style={{ background: hl ? "rgba(0,184,217,0.22)" : "transparent", borderLeft: `5px solid ${hl ? C.cyan : "transparent"}`, paddingLeft: 12, whiteSpace: "pre" }}>
    {text.split(/("[^"]*"?|print|\(|\))/).map((p, i) => <span key={i} style={{ color: p.startsWith('"') ? "#86EFAC" : p === "print" ? "#FCD34D" : "#DDEBFF" }}>{p}</span>)}
    {text.length === 0 && " "}
  </div>
);
export const HELLO = ['print("Hello, World!")', 'print("Welcome to AI Engineering!")', 'print("This is my first Python program.")'];

/* ------------------------------- small UI bits ------------------------------- */
export const Btn: React.FC<{ label: string; primary?: boolean; hot?: boolean; f?: number }> = ({ label, primary, hot, f = 0 }) => (
  <div style={{ display: "inline-block", padding: "12px 34px", borderRadius: 10, fontSize: 26, fontWeight: 800, background: primary ? C.blue : "#EEF3FA", color: primary ? "#fff" : C.ink, border: `2px solid ${primary ? C.blue : C.line}`, boxShadow: hot ? `0 0 ${14 + 16 * pulse(f, 30)}px ${C.cyan}` : "none", transform: hot ? "scale(1.06)" : "none" }}>{label}</div>
);
export const Check: React.FC<{ label: string; on: boolean; hot?: boolean; f?: number }> = ({ label, on: ck, hot, f = 0 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 14px", borderRadius: 14, background: hot ? `${C.cyan}22` : "transparent", border: `3px solid ${hot ? C.cyan : "transparent"}`, boxShadow: hot ? `0 0 ${10 + 14 * pulse(f, 30)}px ${C.cyan}88` : "none" }}>
    <div style={{ width: 36, height: 36, borderRadius: 8, border: `3px solid ${C.blue}`, background: ck ? C.blue : "#fff", color: "#fff", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{ck ? "✓" : ""}</div>
    <div style={{ fontSize: 27, fontWeight: 700 }}>{label}</div>
  </div>
);
export const KeyCap: React.FC<{ k: string }> = ({ k }) => (
  <div style={{ display: "inline-block", padding: "10px 26px", borderRadius: 14, background: "#fff", border: `3px solid ${C.blue}`, boxShadow: `0 6px 0 ${C.line}`, fontSize: 34, fontWeight: 900, fontFamily: MONO }}>{k}</div>
);
export const Bar: React.FC<{ p: number; w: number }> = ({ p, w }) => (
  <div style={{ width: w, height: 22, borderRadius: 11, background: C.mist, overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: `linear-gradient(90deg, ${C.cyan}, ${C.blue})` }} /></div>
);
export const Cursor: React.FC<{ x: number; y: number; click?: boolean }> = ({ x, y, click }) => (
  <div style={{ position: "absolute", left: x, top: y, fontSize: 46, transform: click ? "scale(0.85)" : "none", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))", zIndex: 20 }}>🖱️</div>
);

/* --------------------------------- VS Code --------------------------------- */
export const VSCode: React.FC<{ w: number; h: number; activity?: number; sidebar?: React.ReactNode; tab?: string; saved?: boolean; editor?: React.ReactNode; terminal?: React.ReactNode; termH?: number; menu?: React.ReactNode }> = ({ w, h, activity = 0, sidebar, tab, saved = true, editor, terminal, termH = 230, menu }) => (
  <Win title="Visual Studio Code" w={w} h={h} dark>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
      {menu}
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 66, background: "#0A1D45", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, paddingTop: 16, flex: "none" }}>
          {["📁", "🔍", "🌿", "▶️", "🧩"].map((e, i) => <div key={e} style={{ fontSize: 30, width: 48, height: 48, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: i === activity ? "#1F6BFF55" : "transparent", border: i === activity ? `2px solid ${C.cyan}` : "2px solid transparent" }}>{e}</div>)}
        </div>
        {sidebar !== undefined && <div style={{ width: 330, background: "#0B2150", borderRight: "2px solid #14306B", color: "#DDEBFF", padding: 14, flex: "none", overflow: "hidden" }}>{sidebar}</div>}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ height: 46, background: "#0B2150", display: "flex", alignItems: "flex-end", flex: "none" }}>
            {tab && <div style={{ padding: "8px 22px", background: "#0F2A5C", borderTop: `3px solid ${C.cyan}`, color: "#fff", fontFamily: MONO, fontSize: 22 }}>{tab} <span style={{ color: saved ? C.green : C.amber }}>{saved ? "✓" : "●"}</span></div>}
          </div>
          <div style={{ flex: 1, padding: "16px 12px", fontFamily: MONO, fontSize: 29, lineHeight: 1.55, color: "#DDEBFF", overflow: "hidden" }}>{editor}</div>
          {terminal && <div style={{ height: termH, borderTop: "3px solid #14306B", background: "#0A1D45", flex: "none", overflow: "hidden" }}>{terminal}</div>}
        </div>
      </div>
    </div>
  </Win>
);
