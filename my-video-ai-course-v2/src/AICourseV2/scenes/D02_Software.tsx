import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const SW = [
  { n: "Python", t: "Python", d: "Programming language for AI programs", line: 2, c: C.blue },
  { n: "VS Code", t: "Visual Studio Code", d: "Code editor — write, edit, run", line: 4, c: C.cyan },
  { n: "Git", t: "Git", d: "Track changes & manage versions", line: 6, c: C.amber },
  { n: "GitHub", t: "GitHub", d: "Store & share code online", line: 8, c: C.violet },
];

export const D02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  return (
    <>
      <StageHeading title="What Software Do We Need?" te="ఏ software కావాలి?" accent={C.cyan} no="4 TOOLS" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {SW.map((s, i) => (
        <React.Fragment key={s.t}>
          <Sfx name="pop" at={L[s.line]} />
          <Reveal at={L[s.line]} dir="up" style={{ left: 110 + i * 430, top: 200 }}>
            <Card w={400} h={365} ring={f >= L[s.line] && f < L[s.line + 2] ? s.c : undefined} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.c, letterSpacing: 3 }}>TOOL {i + 1}</div>
              <div style={{ display: "flex", justifyContent: "center", margin: "18px 0" }}><Chip name={s.n} size={92} glow /></div>
              <div style={{ fontSize: 36, fontWeight: 800 }}>{s.t}</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 8, lineHeight: 1.25 }}>{s.d}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[10]} dir="right" style={{ left: 110, top: 610 }}>
        <Card w={1000} h={150} ring={C.green} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ fontSize: 28, fontWeight: 900, color: C.green, letterSpacing: 2 }}>✅ INSTALL IN THIS VIDEO</div><div style={{ display: "flex", gap: 14, marginTop: 10 }}><Pill text="Python" size={30} solid color={C.blue} /><Pill text="VS Code" size={30} solid color={C.cyan} /><Pill text="Git" size={30} solid color={C.amber} /></div></Card>
      </Reveal>
      <Reveal at={L[11]} dir="left" style={{ left: 1150, top: 610 }}>
        <Card w={660} h={150} ring={C.violet} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ fontSize: 28, fontWeight: 900, color: C.violet, letterSpacing: 2 }}>🕒 LATER</div><div style={{ fontSize: 32, fontWeight: 800, marginTop: 8 }}>GitHub account — with online repositories</div></Card>
      </Reveal>
      <Reveal at={L[12]} dir="scale" style={{ left: 0, top: 790, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "14px 50px", borderRadius: 50, background: "#fff", border: `4px solid ${C.rose}`, fontSize: 44, fontWeight: 900, boxShadow: `0 0 ${14 + 16 * pulse(f, 40)}px ${C.rose}66` }}>Git <span style={{ color: C.rose }}>≠</span> GitHub</span></div></Reveal>
      <Sfx name="click" at={L[10]} vol={0.3} /><Sfx name="impact" at={L[12]} vol={0.3} />
      <Reveal at={L[13]} dir="up" style={{ left: 1350, top: 800 }}><Pill text="Start with Python ➜" size={30} solid color={C.blue} /></Reveal>
    </>
  );
};
