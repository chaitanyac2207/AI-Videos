import React from "react";
import { C, MONO } from "./theme";
import { easeOut, prog } from "./ui";

/* ==================== 4 Basic Data Types Cards ==================== */
export const TypesGalleryViz: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(prog(t, 0, 20));
  const cards = [
    { badge: "int", title: "Integer (Whole Number)", ex: "42, -7, 0", pic: "Counting discrete items", c: C.blue },
    { badge: "float", title: "Float (Decimal)", ex: "3.14, 249.5, 4.0", pic: "Measurement on a scale", c: C.cyan },
    { badge: "str", title: "String (Text)", ex: '"Asha", "42"', pic: "Written note in quotes", c: C.violet },
    { badge: "bool", title: "Boolean (Switch)", ex: "True, False", pic: "Light switch (only 2 states)", c: C.green },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, width: "100%", opacity: p }}>
      {cards.map((b) => (
        <div key={b.badge} style={{ background: C.white, border: `2.5px solid ${b.c}`, borderRadius: 16, padding: 20 }}>
          <div style={{ display: "inline-block", padding: "5px 14px", borderRadius: 999, background: b.c, color: C.white, fontFamily: MONO, fontWeight: 900, fontSize: 22 }}>
            {b.badge}
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, marginTop: 12 }}>{b.title}</div>
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: C.codeBg, fontFamily: MONO, fontSize: 21, fontWeight: 800, color: b.c }}>
            {b.ex}
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: C.sub, marginTop: 10 }}>{b.pic}</div>
        </div>
      ))}
    </div>
  );
};

/* ==================== Step-by-Step Name Tag Memory Diagram ==================== */
export const NameTagMemoryViz: React.FC<{ step: number }> = ({ step }) => {
  // step 1: a -> 5 ; step 2: b -> 5 too ; step 3: b -> 6, a stays on 5!
  const bMoves = step >= 3;
  return (
    <svg width="780" height="430" viewBox="0 0 780 430" style={{ background: C.white, borderRadius: 16, border: `2px solid ${C.border}` }}>
      {/* Header */}
      <text x="28" y="38" fill={C.blue} fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
        Name Tags vs Values in Memory
      </text>

      {/* Value 5 */}
      <g transform="translate(510, 95)">
        <rect x="0" y="0" width="170" height="90" rx="18" fill={C.tintInfoBg} stroke={C.blue} strokeWidth="3" />
        <text x="85" y="56" textAnchor="middle" fill={C.blue} fontSize="42" fontWeight="900" fontFamily={MONO}>
          5
        </text>
      </g>

      {/* Value 6 (appears in step 3) */}
      {bMoves && (
        <g transform="translate(510, 265)">
          <rect x="0" y="0" width="170" height="90" rx="18" fill={C.tintOkBg} stroke={C.green} strokeWidth="3" />
          <text x="85" y="56" textAnchor="middle" fill={C.green} fontSize="42" fontWeight="900" fontFamily={MONO}>
            6
          </text>
        </g>
      )}

      {/* Tag a */}
      <g transform="translate(80, 105)">
        <rect x="0" y="0" width="150" height="70" rx="12" fill={C.tintWarnBg} stroke={C.amber} strokeWidth="3" />
        <text x="75" y="44" textAnchor="middle" fill={C.tintWarnInk} fontSize="28" fontWeight="900" fontFamily={MONO}>
          tag: a
        </text>
      </g>
      {/* Arrow a -> 5 */}
      <line x1="230" y1="140" x2="500" y2="140" stroke={C.amber} strokeWidth="4" />
      <polygon points="505,140 490,132 490,148" fill={C.amber} />

      {/* Tag b */}
      {step >= 2 && (
        <>
          <g transform="translate(80, 275)">
            <rect x="0" y="0" width="150" height="70" rx="12" fill={bMoves ? C.tintOkBg : C.tintWarnBg} stroke={bMoves ? C.green : C.amber} strokeWidth="3" />
            <text x="75" y="44" textAnchor="middle" fill={bMoves ? C.tintOkInk : C.tintWarnInk} fontSize="28" fontWeight="900" fontFamily={MONO}>
              tag: b
            </text>
          </g>
          {!bMoves ? (
            <>
              <line x1="230" y1="310" x2="500" y2="165" stroke={C.blue} strokeWidth="4" strokeDasharray="8 5" />
              <polygon points="505,162 488,162 496,176" fill={C.blue} />
              <text x="390" y="400" textAnchor="middle" fill={C.blue} fontSize="20" fontWeight="800">
                Both tags point to the SAME 5!
              </text>
            </>
          ) : (
            <>
              <line x1="230" y1="310" x2="500" y2="310" stroke={C.green} strokeWidth="4" />
              <polygon points="505,310 490,302 490,318" fill={C.green} />
              <text x="390" y="400" textAnchor="middle" fill={C.green} fontSize="20" fontWeight="800">
                Only tag b moved — tag a stayed on 5!
              </text>
            </>
          )}
        </>
      )}
    </svg>
  );
};
