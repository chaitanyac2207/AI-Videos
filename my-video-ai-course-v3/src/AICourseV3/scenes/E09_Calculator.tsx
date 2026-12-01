import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CodeStage, outLines } from "../lesson";
import { TL } from "../mock";

const CODE = ["num1 = 20", "num2 = 10", "", 'print("Addition:", num1 + num2)', 'print("Subtraction:", num1 - num2)', 'print("Multiplication:", num1 * num2)', 'print("Division:", num1 / num2)'];

export const E09: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[8].lines, dur);
  const stageEnd = L[11] - 4;
  const term: TL[] = [{ t: "python calculator.py", at: L[8], kind: "cmd" }, ...outLines(["Addition: 30", "Subtraction: 10", "Multiplication: 200", "Division: 2.0"], L[9], 9)];
  return (
    <>
      <StageHeading title="Mini Project: Simple Calculator" te="Simple Calculator build చేద్దాం" accent={C.blue} no="PRACTICAL" />
      <Reveal at={L[0] + 6} out={L[3] - 4} dir="scale" style={{ left: 260, top: 330 }}>
        <Card w={1400} h={330} ring={C.blue} style={{ textAlign: "center", boxShadow: `0 0 ${20 + 24 * pulse(f, 50)}px ${C.cyan}77` }}><div style={{ fontSize: 100 }}>🧮</div><div style={{ fontSize: 66, fontWeight: 900 }}>LET’S BUILD A <span style={{ color: C.blue }}>SIMPLE CALCULATOR</span></div><div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.sub, marginTop: 8 }}>calculator.py</div></Card>
      </Reveal>
      <Reveal at={L[2]} out={L[3] - 4} dir="up" style={{ left: 560, top: 700 }}><Pill text="Store 2 numbers → basic operations" size={34} solid color={C.cyan} /></Reveal>
      <Sfx name="impact" at={L[0] + 6} vol={0.35} /><Sfx name="pop" at={L[2]} />
      <Reveal at={L[3]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="calculator.py" code={CODE} typing={[{ from: L[3] + 14, to: L[4] - 2, upto: 7 }]}
          hl={[{ line: 0, from: L[4], to: L[5] }, { line: 1, from: L[5], to: L[6] }, ...[3, 4, 5, 6].map((n) => ({ line: n, from: L[6], to: L[8] }))]}
          term={[{ at: L[8], lines: term }]} />
      </Reveal>
      <Reveal at={L[4]} out={L[5] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="num1  →  20" size={36} solid color={C.blue} /></Reveal>
      <Reveal at={L[5]} out={L[6] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="num2  →  10" size={36} solid color={C.cyan} /></Reveal>
      <Reveal at={L[6]} out={L[8] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 12 }}>{["Add", "Subtract", "Multiply", "Divide"].map((t, i) => <Pill key={t} text={t} size={30} solid color={[C.blue, C.cyan, C.violet, C.green][i]} />)}<Pill text='print("Label:", result)' size={28} color={C.sub} /></div></Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Save the file & run it" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[10]} out={stageEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ Calculator built with variables + arithmetic operators" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={L[8]} vol={0.4} /><Sfx name="chime" at={L[9]} vol={0.35} />
      {/* try different values */}
      <Reveal at={L[11]} dir="right" style={{ left: 110, top: 220 }}><Card w={820} h={560} ring={C.blue}><div style={{ fontSize: 28, fontWeight: 900, color: C.blue, letterSpacing: 2 }}>BEFORE</div><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, margin: "10px 0 16px" }}>num1 = 20<br />num2 = 10</div>{["Addition: 30", "Subtraction: 10", "Multiplication: 200", "Division: 2.0"].map((t) => <div key={t} style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.sub, padding: "6px 0" }}>{t}</div>)}</Card></Reveal>
      <Reveal at={L[12]} dir="left" style={{ left: 990, top: 220 }}><Card w={820} h={560} ring={C.green}><div style={{ fontSize: 28, fontWeight: 900, color: C.green, letterSpacing: 2 }}>AFTER — change the values!</div><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, margin: "10px 0 16px" }}>num1 = 50<br />num2 = 5</div>{["Addition: 55", "Subtraction: 45", "Multiplication: 250", "Division: 10.0"].map((t, i) => <Reveal key={t} at={L[12] + 10 + i * 8} dir="left" dist={30} style={{ position: "relative" as const }}><div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.green, padding: "6px 0" }}>{t}</div></Reveal>)}</Card></Reveal>
      <Reveal at={L[13]} dir="scale" style={{ left: 0, top: 800, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Practise — don’t just memorize code! 💪" size={38} solid color={C.blue} /></div></Reveal>
      <Sfx name="swipe" at={L[12]} vol={0.3} /><Sfx name="chime" at={L[13]} vol={0.35} />
    </>
  );
};
