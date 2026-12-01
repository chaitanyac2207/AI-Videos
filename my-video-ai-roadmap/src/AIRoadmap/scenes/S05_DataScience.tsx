import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";

const HEAD = ["Name", "Age", "City", "Salary"];
const RAW = [["Ravi", "24", "Hyderabad", "4.2"], ["Sita", "NaN", "Vizag", "5.1"], ["Ravi", "24", "Hyderabad", "4.2"], ["Anil", "29", "NaN", "??"], ["Kiran", "31", "Guntur", "6.0"]];
const FIXED: Record<string, string> = { "1-1": "27", "3-2": "Vijayawada", "3-3": "4.8" };
const BAR = [58, 92, 74, 120, 100, 140];

export const S05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);
  const clean = easeOut(prog(f, L[3] + 6, L[3] + 46));
  const rowH = 62;
  const charts = easeOut(prog(f, L[4], L[4] + 50));
  return (
    <>
      <StageHeading no="STAGE 3" title="Data Science & Data Handling" te="డేటా సైన్స్ & డేటా హ్యాండ్లింగ్" accent={C.blue} />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* data table */}
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 200 }}>
        <Card w={800} h={420} pad={0} ring={clean > 0.99 ? C.green : undefined} style={{ overflow: "hidden" }}>
          <div style={{ padding: "12px 24px", fontSize: 24, fontWeight: 800, color: clean > 0.5 ? C.green : C.rose }}>{clean > 0.5 ? "CLEAN DATA ✓" : "RAW DATA — messy"}</div>
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", background: C.mist, fontWeight: 800, fontSize: 26, height: 56, alignItems: "center" }}>{HEAD.map((h) => <div key={h} style={{ width: 200, paddingLeft: 24 }}>{h}</div>)}</div>
            {RAW.map((row, ri) => {
              const dup = ri === 2;
              const y = 56 + ri * rowH - (ri > 2 ? rowH * clean : 0);
              return (
                <div key={ri} style={{ position: "absolute", top: y, left: 0, display: "flex", height: rowH, alignItems: "center", fontSize: 26, opacity: dup ? 1 - clean : 1, textDecoration: dup && clean > 0.1 ? "line-through" : "none" }}>
                  {row.map((cell, ci) => {
                    const bad = cell === "NaN" || cell === "??";
                    const fixed = clean > 0.5 && FIXED[`${ri}-${ci}`];
                    const txt = fixed ? FIXED[`${ri}-${ci}`] : cell;
                    return <div key={ci} style={{ width: 200, paddingLeft: 24, fontWeight: 700, color: bad && !fixed ? C.rose : fixed ? C.green : C.ink, background: bad && !fixed ? `${C.rose}18` : dup ? `${C.amber}22` : "transparent", height: rowH - 8, display: "flex", alignItems: "center" }}>{txt}</div>;
                  })}
                </div>
              );
            })}
          </div>
        </Card>
      </Reveal>
      <Reveal at={L[1] + 14} dir="up" style={{ left: 110, top: 645 }}><div style={{ display: "flex", gap: 16 }}><Chip name="CSV" /><Chip name="SQL" /></div></Reveal>
      {/* charts */}
      <Reveal at={L[4]} dir="left" style={{ left: 960, top: 200 }}>
        <Card w={850} h={420}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.sub, marginBottom: 6 }}>DASHBOARD</div>
          <svg width={800} height={340}>
            {BAR.map((b, i) => <rect key={i} x={30 + i * 62} y={300 - b * 1.7 * charts} width={44} height={b * 1.7 * charts} rx={8} fill={i % 2 ? C.cyan : C.blue} />)}
            <polyline points="440,270 520,220 600,235 680,150 760,90" fill="none" stroke={C.rose} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={600} strokeDashoffset={600 - 600 * charts} />
            <line x1={20} y1={300} x2={790} y2={300} stroke={C.line} strokeWidth={3} />
          </svg>
        </Card>
      </Reveal>
      {/* libraries */}
      <Reveal at={L[2]} dir="up" style={{ left: 110, top: 720 }}><Chip name="NumPy" glow={f >= L[2] && f < L[3]} size={56} /></Reveal>
      <Reveal at={L[3]} dir="up" style={{ left: 440, top: 720 }}><Chip name="Pandas" glow={f >= L[3] && f < L[4]} size={56} /></Reveal>
      <Reveal at={L[4]} dir="up" style={{ left: 790, top: 720 }}><Chip name="Matplotlib" glow={f >= L[4] && f < L[5]} size={56} /></Reveal>
      <Reveal at={L[4] + 10} dir="up" style={{ left: 1170, top: 720 }}><Chip name="Seaborn" size={56} /></Reveal>
      {/* preprocessing tags + EDA */}
      {["Missing values", "Duplicates", "Feature scaling", "Feature selection"].map((k, i) => <Reveal key={k} at={L[5] + i * 9} dir="up" dist={20} style={{ left: 110 + i * 300, top: 815 }}><Pill text={k} size={24} color={C.violet} /></Reveal>)}
      <Reveal at={L[6]} dir="scale" style={{ left: 1330, top: 800 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 30, background: C.blue, color: "#fff", fontSize: 34, fontWeight: 800, boxShadow: `0 0 ${14 + 24 * pulse(f, 40)}px ${C.cyan}` }}>🔍 EDA</div>
      </Reveal>
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[3]} /><Sfx name="swipe" at={L[3] + 8} vol={0.3} /><Sfx name="pop" at={L[4]} /><Sfx name="click" at={L[6]} />
    </>
  );
};
