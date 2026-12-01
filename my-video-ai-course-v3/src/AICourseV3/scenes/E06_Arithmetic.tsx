import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage, outLines } from "../lesson";
import { TL } from "../mock";

const CODE = ["a = 10", "b = 3", "", "print(a + b)", "print(a - b)", "print(a * b)", "print(a / b)", "print(a // b)", "print(a % b)", "print(a ** b)"];
const OPS = [
  { s: "+", n: "Addition", ex: "10 + 5 = 15", c: C.blue, line: 2, exl: 4 }, { s: "-", n: "Subtraction", ex: "10 - 5 = 5", c: C.cyan, line: 5, exl: 7 },
  { s: "*", n: "Multiplication", ex: "10 * 5 = 50", c: C.violet, line: 8, exl: 10 }, { s: "/", n: "Division", ex: "10 / 5 = 2.0", c: C.green, line: 11, exl: 13 },
  { s: "//", n: "Floor division", ex: "10 // 3 = 3", c: C.amber, line: 15, exl: 17 }, { s: "%", n: "Modulus", ex: "10 % 3 = 1", c: C.rose, line: 18, exl: 20 },
  { s: "**", n: "Exponentiation", ex: "2 ** 3 = 8", c: C.blue, line: 21, exl: 23 },
];

export const E06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);
  const cardsEnd = L[24] - 4;
  const term: TL[] = [{ t: "python operators.py", at: L[27], kind: "cmd" }, ...outLines(["13", "7", "30"], L[28], 7), { t: "3.3333333333333335", at: L[29], kind: "ok" }, { t: "3", at: L[30], kind: "ok" }, { t: "1", at: L[31], kind: "ok" }, { t: "1000", at: L[32], kind: "ok" }];
  return (
    <>
      <StageHeading title="Arithmetic Operators" te="Arithmetic Operators" accent={C.cyan} no="7 OPERATORS" />
      {OPS.map((o, i) => {
        const x = i < 4 ? 110 + i * 430 : 325 + (i - 4) * 430, y = i < 4 ? 200 : 540;
        const nxt = OPS[i + 1] ? OPS[i + 1].line : L[24];
        return (
          <React.Fragment key={o.n}>
            <Sfx name="pop" at={L[o.line]} />
            <Reveal at={L[o.line]} out={cardsEnd} dir="up" style={{ left: x, top: y }}>
              <Card w={400} h={310} ring={f >= L[o.line] && f < nxt ? o.c : undefined} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 110, fontWeight: 900, color: o.c, lineHeight: 1 }}>{o.s}</div>
                <div style={{ fontSize: 34, fontWeight: 800, margin: "8px 0 14px" }}>{o.n}</div>
                <Reveal at={L[o.exl]} dir="scale" style={{ position: "relative" as const }}><div style={{ display: "inline-block", padding: "10px 24px", borderRadius: 16, background: `${o.c}18`, border: `3px solid ${o.c}`, fontFamily: MONO, fontSize: 36, fontWeight: 900 }}>{o.ex}</div></Reveal>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Reveal at={L[14]} out={cardsEnd} dir="up" style={{ left: 110 + 3 * 430 - 20, top: 540 }}><Card w={380} h={150} ring={C.amber} style={{ display: "flex", alignItems: "center", textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 800 }}>Normal division always gives a <span style={{ color: C.amber }}>float</span></div></Card></Reveal>
      <Sfx name="whoosh" at={L[24]} vol={0.3} />
      <Reveal at={L[24]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="operators.py" code={CODE} typing={[{ from: L[24] + 20, to: L[25] - 4, upto: 10 }]}
          hl={[{ line: 0, from: L[25], to: L[26] }, { line: 1, from: L[25], to: L[26] }, ...[3, 4, 5, 6, 7, 8, 9].map((n) => ({ line: n, from: L[26], to: L[27] })), { line: 6, from: L[29], to: L[30] }, { line: 7, from: L[30], to: L[31] }, { line: 8, from: L[31], to: L[32] }, { line: 9, from: L[32], to: L[33] }]}
          term={[{ at: L[27], lines: term }]} />
      </Reveal>
      <Reveal at={L[25]} out={L[26] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14 }}><Pill text="a = 10" size={34} solid color={C.blue} /><Pill text="b = 3" size={34} solid color={C.cyan} /></div></Reveal>
      <Reveal at={L[26]} out={L[28]} dir="up" style={{ left: 110, top: 800 }}><Pill text="each print() = one operation" size={32} solid color={C.violet} /></Reveal>
      <Reveal at={L[29]} out={L[30] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 / 3 → decimal value" size={32} solid color={C.green} /></Reveal>
      <Reveal at={L[30]} out={L[31] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 // 3 → 3 (floor division)" size={32} solid color={C.amber} /></Reveal>
      <Reveal at={L[31]} out={L[32] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 % 3 → remainder 1" size={32} solid color={C.rose} /></Reveal>
      <Reveal at={L[32]} out={L[33] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="10 ** 3 → 1000" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[33]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ Arithmetic operators done" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={L[27]} vol={0.4} /><Sfx name="chime" at={L[28]} vol={0.3} /><Sfx name="chime" at={L[33]} vol={0.35} />
    </>
  );
};
