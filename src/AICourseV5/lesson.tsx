import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "./theme";
import { prog, Sfx } from "./ui";
import { TL, Term, Win } from "./mock";

const TOK = /("[^"]*"?|'[^']*'?|\b(?:import|from|as|with|open|def|return|class|self|pass|sum|len|print|type|int|float|str|dict|set|list|tuple|input|range|math|random|close|write|read|strip|id|hex|bool)\b|\b(?:and|or|not|in|for|if|else|elif|is|True|False|None)\b|\b\d+(?:\.\d+)?\b|#.*$)/;

export const PyCode: React.FC<{
  text: string;
  hl?: boolean;
  dim?: boolean;
  lh?: number;
  hc?: string;
  lineNo?: number;
  fs?: number;
}> = ({ text, hl, dim, lh = 38, hc = C.cyan, lineNo, fs = 24 }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      background: hl ? `${hc}26` : "transparent",
      borderLeft: `5px solid ${hl ? hc : "transparent"}`,
      paddingLeft: 4,
      height: lh,
      lineHeight: `${lh}px`,
      opacity: dim ? 0.5 : 1,
      transition: "background 0.2s ease",
    }}
  >
    {/* Line Number Gutter */}
    {lineNo !== undefined && (
      <div
        style={{
          width: 48,
          flex: "none",
          textAlign: "right",
          paddingRight: 12,
          color: hl ? hc : "#4A6B9C",
          fontWeight: hl ? 900 : 500,
          fontSize: fs - 6,
          userSelect: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 4,
          fontFamily: MONO,
        }}
      >
        {hl && <span style={{ color: hc, fontSize: 13, marginRight: 2 }}>▶</span>}
        <span>{lineNo}</span>
      </div>
    )}
    {/* Code Line */}
    <div style={{ flex: 1, whiteSpace: "pre", overflow: "hidden", paddingLeft: 6 }}>
      {text.split(TOK).map((p, i) => (
        <span
          key={i}
          style={{
            color:
              p.startsWith('"') || p.startsWith("'")
                ? "#86EFAC"
                : p === "import" || p === "from" || p === "as" || p === "def" || p === "return" || p === "class"
                ? "#F472B6"
                : p === "open" || p === "write" || p === "read" || p === "strip"
                ? "#38BDF8"
                : p === "print" || p === "type" || p === "len" || p === "id" || p === "hex" || p === "int" || p === "float" || p === "str" || p === "bool" || p === "input"
                ? "#FCD34D"
                : p === "and" || p === "or" || p === "not" || p === "in" || p === "for" || p === "if" || p === "else" || p === "elif" || p === "is"
                ? "#F9A8D4"
                : p === "True" || p === "False" || p === "None"
                ? "#C084FC"
                : /^\d/.test(p)
                ? "#93C5FD"
                : p.startsWith("#")
                ? "#6E8FC9"
                : "#DDEBFF",
          }}
        >
          {p}
        </span>
      ))}
      {text.length === 0 && " "}
    </div>
  </div>
);

export type Seg = { from: number; to: number; upto: number };
export type Hl = { line: number; from: number; to: number; color?: string; trace?: string };
export type Override = { line: number; at: number; text: string };
export type TermSet = { at: number; lines: TL[] };

export const CodeStage: React.FC<{
  file: string;
  code: string[];
  typing: Seg[];
  hl?: Hl[];
  term?: TermSet[];
  w?: number;
  h?: number;
  fs?: number;
  lh?: number;
  edits?: Override[];
}> = ({ file, code, typing, hl = [], term = [], w = 1700, h = 590, fs = 23, lh = 36, edits = [] }) => {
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
  for (const r of rows) {
    const o = [...edits].reverse().find((e) => e.line === r.idx && f >= e.at);
    if (o) r.text = o.text;
  }
  const bannerH = 48;
  const titleBarH = 46;
  const tabH = 44;
  const padH = 20;
  const availH = h - titleBarH - tabH - bannerH - padH;
  const maxVis = Math.max(1, Math.floor(availH / lh));
  const act = hl.filter((x) => f >= x.from && f < x.to);
  const pos = act.length ? rows.findIndex((r) => r.idx === act[0].line) : -1;
  let offLines = 0;
  if (pos >= 0) {
    const targetPos = Math.max(0, maxVis - 3);
    if (pos > targetPos) {
      offLines = pos - targetPos;
    }
  }
  const maxScroll = Math.max(0, rows.length - maxVis + 2);
  offLines = Math.max(0, Math.min(offLines, maxScroll));
  const off = offLines * lh;
  const activeTerm = [...term].reverse().find((t) => f >= t.at);
  const hlOf = (idx: number) => hl.find((x) => x.line === idx && f >= x.from && f < x.to);
  const currentActive = act[0];

  return (
    <Win title={`Visual Studio Code — ${file}`} w={w} h={h} dark>
      {/* Sound Effects on line highlight & terminal execution */}
      {hl.map((hItem, idx) => (
        <Sfx key={`hl-sfx-${idx}`} name="pop" at={hItem.from} vol={0.18} />
      ))}
      {term.map((tItem, idx) => (
        <Sfx key={`term-sfx-${idx}`} name="chime" at={tItem.at} vol={0.25} />
      ))}

      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        {/* Left Activity Bar */}
        <div style={{ width: 62, background: "#0A1D45", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 16, flex: "none" }}>
          {["📁", "🔍", "🌿", "▶️", "🧩"].map((e, i) => (
            <div key={e} style={{ fontSize: 26, width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: i === 0 ? "#1F6BFF55" : "transparent", border: i === 0 ? `2px solid ${C.cyan}` : "2px solid transparent" }}>
              {e}
            </div>
          ))}
        </div>
        {/* Code Editor Pane (1.45 flex for wide code lines) */}
        <div style={{ flex: 1.45, display: "flex", flexDirection: "column", minWidth: 0, borderRight: "3px solid #14306B" }}>
          <div style={{ height: 44, background: "#0B2150", display: "flex", alignItems: "flex-end", flex: "none" }}>
            <div style={{ padding: "8px 22px", background: "#0F2A5C", borderTop: `3px solid ${C.cyan}`, color: "#fff", fontFamily: MONO, fontSize: 21 }}>
              🐍 {file}
            </div>
          </div>
          <div style={{ flex: 1, overflow: "hidden", padding: "10px 14px", fontFamily: MONO, fontSize: fs, color: "#DDEBFF" }}>
            <div style={{ transform: `translateY(${-off}px)`, paddingBottom: 60, transition: "transform 0.25s ease" }}>
              {rows.map((r, i) => (
                <div key={r.idx} style={{ position: "relative" }}>
                  <PyCode text={r.text} hl={!!hlOf(r.idx)} hc={hlOf(r.idx)?.color} lh={lh} lineNo={r.idx + 1} fs={fs} />
                  {typingNow && i === rows.length - 1 && f % 30 < 18 && (
                    <span style={{ position: "absolute", left: 60 + r.text.length * fs * 0.605, top: (lh - 26) / 2, width: 3, height: 26, background: C.cyan }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Active Step-by-Step Code Tracing Banner */}
          {currentActive && (
            <div
              style={{
                height: 46,
                background: "#081736",
                borderTop: `2px solid ${currentActive.color || C.cyan}`,
                display: "flex",
                alignItems: "center",
                padding: "0 18px",
                gap: 12,
                fontFamily: MONO,
                fontSize: 17,
                flex: "none",
                boxShadow: "0 -4px 12px rgba(0,0,0,0.3)",
              }}
            >
              <div
                style={{
                  background: currentActive.color || C.cyan,
                  color: "#051329",
                  padding: "3px 10px",
                  borderRadius: 6,
                  fontWeight: 900,
                  fontSize: 13,
                  letterSpacing: 1,
                  flex: "none",
                }}
              >
                LINE {currentActive.line + 1}
              </div>
              <div style={{ color: "#93C5FD", fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 440 }}>
                {code[currentActive.line]?.trim() || ""}
              </div>
              <div style={{ color: "#FCD34D", fontSize: 18, flex: "none" }}>➔</div>
              <div style={{ color: "#86EFAC", fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {currentActive.trace || (code[currentActive.line]?.includes("print") ? "Outputs result to Terminal" : "Executes in Python RAM memory")}
              </div>
            </div>
          )}
        </div>

        {/* Terminal Pane (0.75 flex) */}
        <div style={{ flex: 0.75, display: "flex", flexDirection: "column", minWidth: 0, background: "#0A1D45" }}>
          <div style={{ height: 44, display: "flex", alignItems: "center", padding: "0 20px", fontSize: 17, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", flex: "none", borderBottom: "2px solid #14306B" }}>
            TERMINAL · PowerShell
          </div>
          <div style={{ flex: 1, overflow: "hidden" }}>
            {activeTerm && <Term bare lines={activeTerm.lines} w="100%" h={h - 88} prompt="PS C:\AI-Engineer-Course>" size={21} maxLines={Math.floor((h - 88 - 32) / 36)} />}
          </div>
        </div>
      </div>
    </Win>
  );
};
