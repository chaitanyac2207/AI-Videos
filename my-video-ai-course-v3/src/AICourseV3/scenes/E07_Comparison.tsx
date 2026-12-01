import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage, outLines } from "../lesson";
import { TL } from "../mock";

const CODE = ["a = 10", "b = 5", "", "print(a == b)", "print(a != b)", "print(a > b)", "print(a < b)", "print(a >= b)", "print(a <= b)"];
const OPS = [
  { s: "==", d: "equal to", r: "False", c: C.blue, line: 3 }, { s: "!=", d: "not equal to", r: "True", c: C.cyan, line: 4 }, { s: ">", d: "greater than", r: "True", c: C.violet, line: 5 },
  { s: "<", d: "less than", r: "False", c: C.green, line: 6 }, { s: ">=", d: "greater than or equal", r: "True", c: C.amber, line: 7 }, { s: "<=", d: "less than or equal", r: "False", c: C.rose, line: 8 },
];

export const E07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);
  const symEnd = L[9] - 4, stageEnd = L[16] - 4;
  const run = L[9] + Math.round((L[10] - L[9]) * 0.7);
  const term: TL[] = [{ t: "python compare.py", at: run, kind: "cmd" }, ...outLines(["False", "True", "True", "False", "True", "False"], run + 40, 6)];
  return (
    <>
      <StageHeading title="Comparison Operators" te="Comparison Operators" accent={C.violet} no="TRUE / FALSE" />
      <Reveal at={L[1]} out={symEnd} dir="right" style={{ left: 110, top: 190 }}><div style={{ display: "flex", gap: 16 }}><Pill text="a = 10" size={34} solid color={C.blue} /><Pill text="b = 5" size={34} solid color={C.cyan} /><Pill text="Compare 2 values → True / False" size={30} color={C.sub} /></div></Reveal>
      {OPS.map((o, i) => (
        <React.Fragment key={o.s}>
          <Sfx name="pop" at={L[o.line]} />
          <Reveal at={L[o.line]} out={symEnd} dir="up" style={{ left: 110 + (i % 3) * 590, top: 290 + Math.floor(i / 3) * 280 }}>
            <Card w={550} h={250} ring={f >= L[o.line] && f < L[o.line] + 80 ? o.c : undefined} style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div style={{ fontFamily: MONO, fontSize: 100, fontWeight: 900, color: o.c, minWidth: 150, textAlign: "center" }}>{o.s}</div>
              <div><div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.1 }}>{o.d}</div><div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.sub, marginTop: 10 }}>10 {o.s} 5</div><Reveal at={L[o.line] + 18} dir="scale" style={{ position: "relative" as const, marginTop: 8 }}><Pill text={`→ ${o.r}`} size={26} solid color={o.r === "True" ? C.green : C.rose} /></Reveal></div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Sfx name="whoosh" at={L[9]} vol={0.3} />
      <Reveal at={L[9]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="compare.py" code={CODE} typing={[{ from: L[9] + 12, to: L[9] + Math.round((L[10] - L[9]) * 0.65), upto: 9 }]}
          hl={[{ line: 3, from: L[11], to: L[13] }, { line: 4, from: L[13], to: L[15] }]}
          term={[{ at: run, lines: term }]} />
      </Reveal>
      <Reveal at={L[12]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 == 5   →   False" size={36} solid color={C.rose} /></Reveal>
      <Reveal at={L[14]} out={L[15] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 != 5   →   True" size={36} solid color={C.green} /></Reveal>
      <Reveal at={L[15]} out={stageEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="The other results follow the same rules ✓" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[16]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ display: "flex", gap: 40 }}>
          <Card w={820} h={520} ring={C.blue} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 200, fontWeight: 900, color: C.blue, lineHeight: 1.1 }}>=</div><div style={{ fontSize: 46, fontWeight: 900 }}>ASSIGN</div><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 800, margin: "18px 0", color: C.sub }}>age = 20</div><Reveal at={L[17]} dir="scale" style={{ position: "relative" as const }}><Pill text="stores a value" size={32} solid color={C.blue} /></Reveal></Card>
          <Card w={820} h={520} ring={C.violet} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 200, fontWeight: 900, color: C.violet, lineHeight: 1.1 }}>==</div><div style={{ fontSize: 46, fontWeight: 900 }}>COMPARE</div><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 800, margin: "18px 0", color: C.sub }}>age == 20 → True</div><Reveal at={L[18]} dir="scale" style={{ position: "relative" as const }}><Pill text="checks two values" size={32} solid color={C.violet} /></Reveal></Card>
        </div>
      </Reveal>
      <Reveal at={L[19]} dir="scale" style={{ left: 380, top: 780 }}><Pill text="Very important difference in Python! ⚠️" size={36} solid color={C.rose} /></Reveal>
      <Sfx name="click" at={run} vol={0.4} /><Sfx name="impact" at={L[16]} vol={0.3} /><Sfx name="chime" at={L[19]} vol={0.3} />
    </>
  );
};
