import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";

const TODAY = [{ t: "User Input", e: "⌨️", c: C.blue }, { t: "Type Conversion", e: "🔄", c: C.cyan }, { t: "Strings", e: "🔤", c: C.violet }];

export const F01: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[0].lines, dur);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} />
      <StageHeading title="Welcome Back!" te="ముందు video recap" accent={C.blue} no="VIDEO 4" />
      <Reveal at={L[2]} dir="right" style={{ left: 110, top: 200 }}>
        <Card w={880} h={330} pad={0} ring={C.blue} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontFamily: MONO, fontSize: 22 }}>🐍 Video 3 — recap</div>
          <div style={{ padding: "18px 30px", fontFamily: MONO, fontSize: 36, lineHeight: 1.5, color: "#DDEBFF" }}>age = <span style={{ color: "#93C5FD" }}>20</span><br />marks = <span style={{ color: "#93C5FD" }}>92.5</span><br /><span style={{ color: "#FCD34D" }}>print</span>(age)<br /><span style={{ color: "#FCD34D" }}>print</span>(<span style={{ color: "#FCD34D" }}>type</span>(marks))</div>
          <Reveal at={L[3]} dir="left" dist={30} style={{ right: 30, top: 70 }}><div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 800, color: "#4ADE80", textAlign: "right", lineHeight: 1.5 }}>20<br />&nbsp;<br />&nbsp;<br /></div></Reveal>
          <Reveal at={L[3] + 14} dir="left" dist={30} style={{ right: 30, top: 70 + 3 * 54 }}><div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 800, color: "#4ADE80" }}>{"<class 'float'>"}</div></Reveal>
        </Card>
      </Reveal>
      {[["🐍 Python programming started", C.blue, 2], ["📦 Variables", C.cyan, 3], ["🔢 int · float · str · bool", C.violet, 3], ["➕ Arithmetic operators", C.green, 4], ["⚖️ Comparison operators", C.amber, 4], ["🔀 Logical operators", C.rose, 4], ["🧮 Simple calculator", C.blue, 5]].map(([t, c, ln], i) => (
        <React.Fragment key={t as string}>
          <Sfx name="pop" at={L[ln as number] + (i % 3) * 8} vol={0.3} />
          <Reveal at={L[ln as number] + (i === 2 ? 10 : i === 4 ? 10 : i === 5 ? 20 : 0)} dir="left" dist={40} style={{ left: 1060, top: 200 + i * 66 }}><Pill text={t as string} size={30} solid color={c as string} /></Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[6]} dir="up" style={{ left: 110, top: 560 }}><Pill text="TODAY WE LEARN" size={30} solid color={C.green} /></Reveal>
      {TODAY.map((t, i) => (
        <React.Fragment key={t.t}>
          <Sfx name="pop" at={L[6] + 10 + i * 12} />
          <Reveal at={L[6] + 10 + i * 12} dir="up" style={{ left: 110 + i * 590, top: 630 }}><Card w={550} h={190} ring={t.c} style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 80 }}>{t.e}</div><div style={{ fontSize: 44, fontWeight: 900, color: t.c, lineHeight: 1.1 }}>{t.t}</div></Card></Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[7]} dir="scale" style={{ left: 1130, top: 850 }}><Pill text="Open VS Code ➜ let’s continue" size={30} color={C.sub} /></Reveal>
      <Sfx name="chime" at={L[7]} vol={0.3} />
    </>
  );
};
