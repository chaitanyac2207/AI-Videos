import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { Win } from "../mock";

export const G01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} />
      <StageHeading title="Python Conditional Statements" te="Conditional Statements" accent={C.blue} no="VIDEO 5" />
      {/* question on a computer screen */}
      <Reveal at={L[1]} out={L[5] - 4} dir="scale" style={{ left: 360, top: 250 }}>
        <Win title="Student Result App" w={1200} h={470}><div style={{ textAlign: "center", paddingTop: 80 }}><div style={{ fontSize: 100 }}>🎓</div><Reveal at={L[3]} dir="up" style={{ position: "relative" as const }}><div style={{ fontSize: 66, fontWeight: 900, marginTop: 10 }}>Is the student <span style={{ color: C.blue }}>eligible to pass?</span></div></Reveal></div></Win>
      </Reveal>
      <Reveal at={L[3]} out={L[5] - 4} dir="up" style={{ left: 360, top: 760 }}><Pill text="Today: CONDITIONAL STATEMENTS — decision making in code" size={32} solid color={C.cyan} /></Reveal>
      <Sfx name="impact" at={L[3]} vol={0.3} />
      {/* result app rule */}
      <Reveal at={L[5]} dir="right" style={{ left: 110, top: 220 }}><Card w={820} h={150} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 70 }}>📝</div><div style={{ fontSize: 40, fontWeight: 800 }}>Student result application</div></Card></Reveal>
      <Reveal at={L[6]} dir="up" style={{ left: 110, top: 420 }}><Card w={820} h={190} ring={C.green} style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.blue }}>marks &gt;= 35</div><div style={{ fontSize: 50, fontWeight: 900 }}>➜</div><Pill text="Pass ✓" size={44} solid color={C.green} /></Card></Reveal>
      <Reveal at={L[7]} dir="up" style={{ left: 110, top: 650 }}><Card w={820} h={190} ring={C.rose} style={{ display: "flex", alignItems: "center", gap: 22 }}><div style={{ fontSize: 40, fontWeight: 900, color: C.sub }}>otherwise</div><div style={{ fontSize: 50, fontWeight: 900 }}>➜</div><Pill text="Fail ✗" size={44} solid color={C.rose} /></Card></Reveal>
      <Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[6]} /><Sfx name="pop" at={L[7]} />
      <Reveal at={L[8]} dir="scale" style={{ left: 1010, top: 260 }}>
        <Card w={800} h={420} ring={C.violet} style={{ textAlign: "center", boxShadow: `0 0 ${16 + 22 * pulse(f, 45)}px ${C.violet}66` }}><div style={{ fontSize: 120 }}>🤔</div><div style={{ fontSize: 50, fontWeight: 900 }}>How does</div><div style={{ display: "flex", justifyContent: "center", margin: "10px 0" }}><Chip name="Python" size={70} glow /></div><div style={{ fontSize: 50, fontWeight: 900 }}>make this decision?</div></Card>
      </Reveal>
      <Reveal at={L[9]} dir="up" style={{ left: 1010, top: 710 }}><Pill text="That is exactly what we learn today!" size={32} solid color={C.green} /></Reveal>
      {["if", "elif", "else", "nested if"].map((t, i) => <Reveal key={t} at={L[10] + i * 10} dir="up" dist={26} style={{ left: 1010 + i * 195, top: 790 }}><Pill text={t} size={30} solid color={[C.blue, C.cyan, C.violet, C.amber][i]} /></Reveal>)}
      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 870 }}><Pill text="Let’s get started! 🚀" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="chime" at={L[9]} vol={0.3} /><Sfx name="pop" at={L[10]} />
    </>
  );
};
