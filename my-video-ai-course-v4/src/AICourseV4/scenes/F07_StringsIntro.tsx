import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const EX = [{ s: '"Python"', e: "🐍", c: C.blue, line: 3 }, { s: '"Hello World"', e: "👋", c: C.cyan, line: 4 }, { s: '"Artificial Intelligence"', e: "🤖", c: C.violet, line: 5 }];
const TOPICS = ["Indexing", "Slicing", "Methods", "Concatenation", "f-strings"];

export const F07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);
  return (
    <>
      <StageHeading title="What is a String?" te="String అంటే ఏమిటి?" accent={C.violet} no="STRINGS" />
      <Sfx name="whoosh" at={L[0]} vol={0.3} />
      <Reveal at={L[1]} dir="down" style={{ left: 110, top: 200 }}><Card w={1700} h={110} ring={C.violet} style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 800 }}>String = a data type used to store <span style={{ color: C.violet, margin: "0 12px" }}>text</span> 🔤</Card></Reveal>
      {EX.map((x, i) => (
        <React.Fragment key={x.s}>
          <Sfx name="pop" at={L[x.line]} />
          <Reveal at={L[x.line]} dir="up" style={{ left: 110 + i * 590, top: 350 }}>
            <Card w={550} h={260} ring={x.c} style={{ textAlign: "center", boxShadow: f >= L[x.line] && f < L[x.line] + 60 ? `0 0 ${14 + 16 * pulse(f, 30)}px ${x.c}77` : undefined }}>
              <div style={{ fontSize: 70 }}>{x.e}</div>
              <div style={{ fontFamily: MONO, fontSize: x.s.length > 14 ? 38 : 52, fontWeight: 900, color: x.c, marginTop: 8 }}>{x.s}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[6]} dir="up" style={{ left: 110, top: 650 }}><div style={{ display: "flex", gap: 16 }}>{[["👤 names", C.blue], ["💬 messages", C.cyan], ["📝 descriptions", C.violet], ["📄 other text", C.green]].map(([t, c]) => <Pill key={t as string} text={t as string} size={30} solid color={c as string} />)}</div></Reveal>
      <Reveal at={L[7]} dir="up" style={{ left: 110, top: 730 }}><Pill text="Python gives many useful string operations" size={30} color={C.sub} /></Reveal>
      {TOPICS.map((t, i) => <Reveal key={t} at={L[8] + i * 9} dir="up" dist={24} style={{ left: 110 + i * 340, top: 800 }}><Pill text={`${i + 1}. ${t}`} size={28} solid color={[C.blue, C.cyan, C.violet, C.green, C.amber][i]} /></Reveal>)}
      <Sfx name="chime" at={L[8]} vol={0.3} />
    </>
  );
};
