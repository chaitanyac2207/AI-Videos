import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CalcViz, GDViz, MatrixViz, ProbViz } from "../viz";

const ITEMS = [
  { t: "Linear Algebra", te: "లీనియర్ ఆల్జీబ్రా", kw: "Vectors · Matrices", Viz: MatrixViz, c: C.blue },
  { t: "Calculus", te: "కాల్క్యులస్", kw: "Derivatives · Gradients", Viz: CalcViz, c: C.cyan },
  { t: "Probability & Statistics", te: "ప్రాబబిలిటీ & స్టాటిస్టిక్స్", kw: "Mean · Variance · Distributions", Viz: ProbViz, c: C.violet },
  { t: "Optimization", te: "ఆప్టిమైజేషన్", kw: "Gradient Descent", Viz: GDViz, c: C.rose },
];

export const S04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);
  return (
    <>
      <StageHeading no="STAGE 2" title="Mathematics & Statistics" te="మ్యాథమెటిక్స్ & స్టాటిస్టిక్స్" accent={C.cyan} />
      {ITEMS.map((it, i) => {
        const at = L[2 + i];
        const t = f - at;
        const hot = f >= L[6] ? 0.5 + 0.5 * pulse(f, 60) : 1;
        return (
          <React.Fragment key={it.t}>
            <Sfx name="pop" at={at} />
            <Reveal at={at} dir={i % 2 ? "left" : "right"} style={{ left: 110 + (i % 2) * 870, top: 200 + Math.floor(i / 2) * 300 }}>
              <Card w={830} h={270} pad={20} ring={f >= L[2 + i] && f < (L[3 + i] ?? 1e9) ? it.c : undefined} style={{ display: "flex", alignItems: "center", gap: 20, opacity: hot }}>
                <div style={{ width: 330, height: 230, flex: "none", background: C.sky, borderRadius: 20 }}><it.Viz t={Math.max(0, t)} /></div>
                <div><div style={{ fontSize: 40, fontWeight: 800, color: it.c, lineHeight: 1.1 }}>{it.t}</div><div style={{ fontSize: 24, color: C.sub, fontWeight: 600, margin: "6px 0 14px" }}>{it.te}</div><Pill text={it.kw} size={22} color={it.c} /></div>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Sfx name="chime" at={L[6]} vol={0.3} />
      <Reveal at={L[6]} dir="up" style={{ left: 360, top: 810 }}><Pill text="Understand the concepts — not every formula" size={34} solid color={C.blue} /></Reveal>
    </>
  );
};
