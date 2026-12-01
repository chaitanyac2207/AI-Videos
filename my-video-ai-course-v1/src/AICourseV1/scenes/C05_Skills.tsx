import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { useCurrentFrame } from "remotion";

const SK = [
  { t: "Programming", te: "ప్రోగ్రామింగ్", e: "🐍", c: C.blue, line: 2, kw: ["Python"] },
  { t: "Mathematics", te: "మ్యాథమెటిక్స్", e: "➗", c: C.cyan, line: 4, kw: ["Linear Algebra", "Probability", "Statistics", "Calculus"] },
  { t: "Data Science", te: "డేటా సైన్స్", e: "📊", c: C.violet, line: 7, kw: ["Collect", "Clean", "Process", "Analyse"] },
  { t: "Machine Learning", te: "మెషిన్ లెర్నింగ్", e: "🤖", c: C.green, line: 9, kw: ["Train", "Predict"] },
  { t: "Deep Learning", te: "డీప్ లెర్నింగ్", e: "🧠", c: C.rose, line: 11, kw: ["Neural networks"] },
  { t: "Generative AI", te: "జనరేటివ్ AI", e: "✨", c: C.amber, line: 13, kw: ["LLMs", "Prompting", "Embeddings", "Vector DB", "RAG"] },
  { t: "AI Agents", te: "AI ఏజెంట్స్", e: "🕹️", c: C.blue, line: 15, kw: ["Use tools", "Multi-task"] },
  { t: "Deployment", te: "డిప్లాయ్‌మెంట్", e: "☁️", c: C.cyan, line: 17, kw: ["APIs", "Online"] },
];

export const C05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);
  return (
    <>
      <StageHeading title="Skills to become an AI Engineer" te="8 important skills" accent={C.blue} no="SKILLS" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {SK.map((s, i) => {
        const at = L[s.line];
        const next = SK[i + 1] ? L[SK[i + 1].line] : L[19];
        const x = 110 + (i % 4) * 430, y = 200 + Math.floor(i / 4) * 340;
        return (
          <React.Fragment key={s.t}>
            <Sfx name="pop" at={at} />
            <Reveal at={at} dir="up" style={{ left: x, top: y }}>
              <Card w={400} h={325} ring={f >= at && f < next ? s.c : undefined}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 70, height: 70, borderRadius: 22, background: `${s.c}22`, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.e}</div><div style={{ fontSize: 22, fontWeight: 900, color: s.c, letterSpacing: 2 }}>SKILL {i + 1}</div></div>
                <div style={{ fontSize: 36, fontWeight: 800, marginTop: 10 }}>{s.t}</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.sub }}>{s.te}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>{s.kw.map((k, j) => <Reveal key={k} at={at + 16 + j * 7} dir="scale" style={{ position: "relative" }}><Pill text={k} size={18} color={s.c} /></Reveal>)}</div>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Sfx name="chime" at={L[19]} vol={0.3} />
      <Reveal at={L[19]} dir="up" style={{ left: 1190, top: 78 }}><Pill text="Step by step — all covered ✓" size={30} solid color={C.green} /></Reveal>
    </>
  );
};
