import React from "react";
import { C, MONO } from "./theme";
import { easeOut, prog } from "./ui";

/* ==================== 5-Box Interactive Program Pipeline ==================== */
export const InputPipelineViz: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(prog(t, 0, 20));
  const steps = [
    { no: "1", label: "User Types", sub: 'Keyboard "20"', c: C.blue },
    { no: "2", label: "input() -> str", sub: "ALWAYS Text!", c: C.amber },
    { no: "3", label: "Convert", sub: "int() / float()", c: C.cyan },
    { no: "4", label: "Calculate", sub: "Real Math", c: C.violet },
    { no: "5", label: "f-string", sub: 'f"{val:.1f}" Prints', c: C.green },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, width: "100%", opacity: p }}>
      {steps.map((s) => (
        <div key={s.no} style={{ background: C.white, border: `2.5px solid ${s.c}`, borderRadius: 16, padding: 18, textAlign: "center" }}>
          <div style={{ display: "inline-block", width: 38, height: 38, lineHeight: "38px", borderRadius: 999, background: s.c, color: C.white, fontWeight: 900, fontSize: 20 }}>
            {s.no}
          </div>
          <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 10 }}>{s.label}</div>
          <div style={{ marginTop: 8, padding: "6px 10px", borderRadius: 8, background: C.codeBg, fontFamily: MONO, fontVariantLigatures: "none", fontSize: 17, fontWeight: 800, color: s.c }}>
            {s.sub}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ==================== Type Conversion Jugs ==================== */
export const ConversionJugsViz: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(prog(t, 0, 18));
  const items = [
    { fn: 'int("20")', out: "20  (int)", note: "Only whole-number text! Cuts float decimals.", c: C.blue },
    { fn: 'float("92.5")', out: "92.5  (float)", note: "Accepts whole OR decimal text cleanly.", c: C.cyan },
    { fn: "str(100)", out: '"100"  (str)', note: "Number -> Text (e.g. joining with '+').", c: C.violet },
    { fn: 'int(float("20.5"))', out: "20  (SAFE!)", note: "Safe trick for '20.5' -> float -> int.", c: C.green },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, width: "100%", opacity: p }}>
      {items.map((it) => (
        <div key={it.fn} style={{ background: C.white, border: `2.5px solid ${it.c}`, borderRadius: 16, padding: 18 }}>
          <div style={{ fontFamily: MONO, fontVariantLigatures: "none", fontSize: 20, fontWeight: 900, color: it.c }}>
            {it.fn}
          </div>
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: C.tintOkBg, fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.ink }}>
            -&gt; {it.out}
          </div>
          <div style={{ fontSize: 17, fontWeight: 600, color: C.sub, marginTop: 10, lineHeight: 1.35 }}>{it.note}</div>
        </div>
      ))}
    </div>
  );
};

/* ==================== Cut-Marks String Slicing SVG ("PYTHON") ==================== */
export const CutMarksSliceViz: React.FC<{ showCuts: boolean }> = ({ showCuts }) => {
  const letters = ["P", "Y", "T", "H", "O", "N"];
  const startX = 110;
  const cellW = 140;

  return (
    <svg width="1060" height="390" viewBox="0 0 1060 390" style={{ background: C.white, borderRadius: 16, border: `2px solid ${C.border}` }}>
      <text x="36" y="40" fill={C.blue} fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
        String Positions &amp; Cut Marks for &quot;PYTHON&quot;
      </text>

      {/* Character Boxes */}
      {letters.map((ch, i) => {
        const x = startX + i * cellW;
        const inSlice = showCuts && i >= 2 && i < 5;
        return (
          <g key={ch}>
            <rect
              x={x}
              y={74}
              width={cellW - 8}
              height={88}
              rx={12}
              fill={inSlice ? C.tintOkBg : C.tintInfoBg}
              stroke={inSlice ? C.green : C.blue}
              strokeWidth={inSlice ? 3.5 : 2.5}
            />
            <text x={x + (cellW - 8) / 2} y={132} textAnchor="middle" fill={inSlice ? C.tintOkInk : C.blue} fontSize="42" fontWeight="900" fontFamily={MONO}>
              {ch}
            </text>
            {/* Positive Index */}
            <text x={x + (cellW - 8) / 2} y={200} textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="800" fontFamily={MONO}>
              {i}
            </text>
            {/* Negative Index */}
            <text x={x + (cellW - 8) / 2} y={236} textAnchor="middle" fill={C.violet} fontSize="22" fontWeight="700" fontFamily={MONO}>
              {i - 6}
            </text>
          </g>
        );
      })}

      {/* Row labels on right */}
      <text x="960" y="198" fill={C.ink} fontSize="16" fontWeight="700">pos</text>
      <text x="960" y="234" fill={C.violet} fontSize="16" fontWeight="700">neg</text>

      {/* Cut Marks Between Characters 0..6 */}
      {showCuts &&
        [0, 1, 2, 3, 4, 5, 6].map((mark) => {
          const cx = startX + mark * cellW - 4;
          const isCut = mark === 2 || mark === 5;
          return (
            <g key={mark}>
              <line
                x1={cx}
                y1={isCut ? 60 : 272}
                x2={cx}
                y2={296}
                stroke={isCut ? C.rose : C.sub}
                strokeWidth={isCut ? 3.5 : 1.5}
                strokeDasharray={isCut ? "6 4" : undefined}
              />
              <text x={cx} y={322} textAnchor="middle" fill={isCut ? C.rose : C.sub} fontSize={isCut ? "24" : "20"} fontWeight="900" fontFamily={MONO}>
                {mark}
              </text>
            </g>
          );
        })}

      {showCuts && (
        <text x="530" y="366" textAnchor="middle" fill={C.green} fontSize="22" fontWeight="900" fontFamily={MONO}>
          word[2:5] -&gt; cut at 2 and 5 -&gt; &quot;THO&quot; (length = 5 - 2 = 3!)
        </text>
      )}
    </svg>
  );
};
