import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading } from "../ui";

const ITEMS = [{ n: "Python", t: "Python installed", line: 2 }, { n: "VS Code", t: "VS Code installed", line: 2 }, { n: "Git", t: "Git installed", line: 2 }];

export const E01: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[0].lines, dur);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} />
      <StageHeading title="Welcome Back!" te="ముందు video recap" accent={C.blue} no="VIDEO 3" />
      <Reveal at={8} dir="up" style={{ left: 110, top: 200 }}><Pill text="PREVIOUS LESSON — RECAP" size={30} solid color={C.cyan} /></Reveal>
      {ITEMS.map((it, i) => (
        <React.Fragment key={it.n}>
          <Sfx name="pop" at={L[2] + i * 12} />
          <Reveal at={L[2] + i * 12} dir="up" style={{ left: 110 + i * 330, top: 290 }}><Card w={300} h={210} ring={C.green} style={{ textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center" }}><Chip name={it.n} size={64} /></div><div style={{ fontSize: 26, fontWeight: 800, marginTop: 16 }}>✓ {it.t}</div></Card></Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[3]} dir="up" style={{ left: 110, top: 540 }}>
        <Card w={960} h={290} pad={0} ring={C.blue} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ padding: "14px 22px", background: "#0B2150", color: "#9CC1FF", fontFamily: MONO, fontSize: 22 }}>🐍 hello.py — our first Python program</div>
          <div style={{ padding: "26px 34px", fontFamily: MONO, fontSize: 40, color: "#DDEBFF" }}><span style={{ color: "#FCD34D" }}>print</span>(<span style={{ color: "#86EFAC" }}>"Hello, World!"</span>)</div>
          <Reveal at={L[3] + 24} dir="up" dist={20} style={{ left: 34, top: 170 }}><div style={{ fontFamily: MONO, fontSize: 34, color: "#4ADE80", fontWeight: 800 }}>Hello, World!</div></Reveal>
        </Card>
      </Reveal>
      <Reveal at={L[4]} dir="left" style={{ left: 1130, top: 290 }}><Card w={680} h={540} ring={C.violet} style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", gap: 26 }}><div style={{ fontSize: 34, fontWeight: 900, color: C.violet, letterSpacing: 3 }}>TODAY</div><div style={{ fontSize: 52, fontWeight: 900 }}>Real Python programming starts! 🐍</div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>{["Variables", "Data types", "Operators"].map((t, i) => <Reveal key={t} at={L[5] + i * 10} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={30} solid color={[C.blue, C.cyan, C.violet][i]} /></Reveal>)}</div></Card></Reveal>
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 850 }}><Pill text="Open VS Code — let’s begin! 🚀" size={34} solid color={C.green} /></Reveal>
      <Sfx name="pop" at={L[3]} /><Sfx name="pop" at={L[4]} /><Sfx name="chime" at={L[6]} vol={0.35} />
    </>
  );
};
