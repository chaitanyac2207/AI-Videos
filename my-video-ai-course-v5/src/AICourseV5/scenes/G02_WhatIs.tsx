import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Arrow, Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Diamond, FBox, TF } from "../cond";
import { useCurrentFrame } from "remotion";

const EX = [{ e: "🌧️", c1: "It is raining", r: "☂️ take an umbrella", color: C.blue, line: 3 }, { e: "🌡️", c1: "Temperature is high", r: "🌀 turn on the fan", color: C.cyan, line: 4 }, { e: "📝", c1: "Marks ≥ 35", r: "✅ display Pass", color: C.green, line: 5 }];

export const G02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  return (
    <>
      <StageHeading title="What are Conditional Statements?" te="Conditional Statements అంటే ఏమిటి?" accent={C.cyan} no="DECISIONS" />
      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}><Pill text="Used to make DECISIONS in a program" size={30} solid color={C.blue} /></Reveal>
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 260 }}><Card w={780} h={120} ring={C.cyan} style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3 }}>Tells Python what to do when a condition is <span style={{ color: C.green }}>true</span> or <span style={{ color: C.rose }}>false</span></Card></Reveal>
      <Reveal at={L[2]} dir="right" style={{ left: 110, top: 410 }}><Pill text="Examples" size={28} color={C.sub} /></Reveal>
      {EX.map((x, i) => (
        <React.Fragment key={x.c1}>
          <Sfx name="pop" at={L[x.line]} />
          <Reveal at={L[x.line]} dir="right" style={{ left: 110, top: 470 + i * 130 }}>
            <Card w={780} h={110} pad={14} ring={x.color} style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ fontSize: 56 }}>{x.e}</div><div style={{ fontSize: 30, fontWeight: 800 }}><span style={{ color: x.color }}>IF</span> {x.c1}</div><div style={{ fontSize: 34, fontWeight: 900, color: x.color }}>➜</div><div style={{ fontSize: 30, fontWeight: 800 }}>{x.r}</div></Card>
          </Reveal>
        </React.Fragment>
      ))}
      {/* flowchart */}
      <Reveal at={L[6]} dir="down" style={{ left: 1000, top: 190 }}><Pill text="Python flow" size={28} color={C.sub} /></Reveal>
      <Diamond cx={1400} cy={390} text="Condition ?" at={L[6]} hot={f >= L[6] && f < L[7]} />
      <Arrow x1={1330} y1={470} x2={1170} y2={590} at={L[7]} color={C.green} />
      <TF x={1170} y={510} ok at={L[7]} />
      <FBox x={1010} y={600} w={320} h={150} text="Run code block A" at={L[7] + 10} color={C.green} />
      <Arrow x1={1470} y1={470} x2={1630} y2={590} at={L[8]} color={C.rose} dashed />
      <TF x={1560} y={510} ok={false} at={L[8]} />
      <FBox x={1470} y={600} w={320} h={150} text="Run code block B (another)" at={L[8] + 10} color={C.rose} />
      <Reveal at={L[7]} out={L[8]} dir="up" style={{ left: 1010, top: 790 }}><Pill text="TRUE → run the related code" size={28} solid color={C.green} /></Reveal>
      <Reveal at={L[8]} dir="up" style={{ left: 1010, top: 790 }}><Pill text="FALSE → can run a different block" size={28} solid color={C.rose} /></Reveal>
      <Sfx name="pop" at={L[6]} /><Sfx name="click" at={L[7] + 10} vol={0.3} /><Sfx name="click" at={L[8] + 10} vol={0.3} />
      {/* three statements */}
      <Reveal at={L[9]} dir="up" style={{ left: 110, top: 880 }}><Pill text="3 conditional statements:" size={26} color={C.sub} /></Reveal>
      {["if", "elif", "else"].map((t, i) => <Reveal key={t} at={L[10] + i * 12} dir="scale" style={{ left: 520 + i * 160, top: 876 }}><Pill text={t} size={30} solid color={[C.blue, C.cyan, C.violet][i]} /></Reveal>)}
      <Sfx name="chime" at={L[10]} vol={0.3} />
    </>
  );
};
