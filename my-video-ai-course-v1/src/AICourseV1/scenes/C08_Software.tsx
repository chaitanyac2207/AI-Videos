import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const MAIN = [
  { n: ["VS Code"], t: "Visual Studio Code", d: "Code editor", line: 1, c: C.blue },
  { n: ["Python"], t: "Python", d: "Programming", line: 2, c: C.cyan },
  { n: ["Git", "GitHub"], t: "Git + GitHub", d: "Manage & store projects", line: 3, c: C.violet },
  { n: ["Jupyter Notebook"], t: "Jupyter Notebook", d: "Data science & ML practice", line: 4, c: C.amber },
];
const LATER = [{ n: ["MySQL", "PostgreSQL"], t: "Database software" }, { n: ["Postman"], t: "Postman" }, { n: ["Docker"], t: "Docker" }, { n: ["Ollama"], t: "Ollama" }];

export const C08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  return (
    <>
      <StageHeading title="Software Required for this Course" te="కావాల్సిన Software" accent={C.blue} no="SETUP" />
      <Sfx name="whoosh" at={L[0]} vol={0.3} />
      {MAIN.map((m, i) => (
        <React.Fragment key={m.t}>
          <Sfx name="pop" at={L[m.line]} />
          <Reveal at={L[m.line]} dir="up" style={{ left: 110 + i * 430, top: 200 }}>
            <Card w={400} h={290} ring={f >= L[m.line] && f < L[m.line + 1] ? m.c : undefined} style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center", gap: 12 }}>{m.n.map((n) => <Chip key={n} name={n} size={m.n.length > 1 ? 54 : m.n[0].length > 8 ? 56 : 86} glow />)}</div>
              <div style={{ fontSize: 33, fontWeight: 800, marginTop: 16 }}>{m.t}</div>
              <div style={{ fontSize: 23, fontWeight: 600, color: C.sub }}>{m.d}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[5]} dir="right" style={{ left: 110, top: 520 }}><Pill text="LATER — when the topic needs them" size={30} solid color={C.sub} /></Reveal>
      {LATER.map((m, i) => (
        <Reveal key={m.t} at={L[5] + 8 + i * 9} dir="up" style={{ left: 110 + i * 430, top: 595 }}>
          <div style={{ width: 400, height: 190, borderRadius: 28, border: `4px dashed ${C.line}`, background: "rgba(255,255,255,0.7)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>{m.n.map((n) => <Chip key={n} name={n} size={50} />)}</div>
        </Reveal>
      ))}
      <Reveal at={L[6]} out={L[7] - 4} dir="scale" style={{ left: 0, top: 810, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="✋ Don’t install everything now" size={36} solid color={C.rose} /></div></Reveal>
      <Reveal at={L[7]} out={L[8] - 4} dir="scale" style={{ left: 0, top: 810, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Install when required — step by step guide ✓" size={36} solid color={C.green} /></div></Reveal>
      <Sfx name="click" at={L[6]} vol={0.4} /><Sfx name="chime" at={L[8]} vol={0.35} />
      <Reveal at={L[8]} dir="left" style={{ left: 0, top: 810, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "14px 54px", borderRadius: 50, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 38, fontWeight: 900, boxShadow: `0 0 ${16 + 20 * pulse(f, 40)}px ${C.cyan}` }}>NEXT VIDEO ➜ Prepare your computer 💻</span></div></Reveal>
    </>
  );
};
