import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";
import { Snippet, K, KW, FN } from "../cond";

const CODE = ['age = int(input("Enter your age: "))', "", "if age >= 18:", '    print("You are eligible to vote")', "else:", '    print("You are not eligible to vote")'];

export const G04: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[3].lines, dur);
  const synEnd = L[4] - 4;
  const r1 = L[11];
  const t1: TL[] = [{ t: "python if_else.py", at: r1, kind: "cmd" }, { t: "Enter your age: ", at: r1 + 36, kind: "ask", ans: "20", ansAt: r1 + 42 }, { t: "You are eligible to vote", at: Math.max(L[12], r1 + 64), kind: "ok" }];
  const r2 = Math.max(L[13], r1 + 110);
  const t2: TL[] = [{ t: "python if_else.py", at: r2, kind: "cmd" }, { t: "Enter your age: ", at: r2 + 36, kind: "ask", ans: "15", ansAt: r2 + 42 }, { t: "You are not eligible to vote", at: r2 + 64, kind: "ok" }];
  return (
    <>
      <StageHeading title="The if-else Statement" te="if-else Statement" accent={C.cyan} no="if · else" />
      <Reveal at={L[0]} out={synEnd} dir="right" style={{ left: 110, top: 200 }}><Pill text="What if the condition is FALSE?" size={34} solid color={C.rose} /></Reveal>
      <Reveal at={L[1]} out={synEnd} dir="right" style={{ left: 110, top: 290 }}><Card w={900} h={130} ring={C.amber} style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}>age below 18 → display <span style={{ color: C.rose, margin: "0 10px" }}>"Not eligible to vote"</span></Card></Reveal>
      <Reveal at={L[2]} out={synEnd} dir="scale" style={{ left: 110, top: 460 }}><div style={{ padding: "16px 50px", borderRadius: 24, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontFamily: MONO, fontSize: 70, fontWeight: 900 }}>else</div></Reveal>
      <Snippet at={L[3]} out={synEnd} x={1000} y={290} w={810} title="Syntax" lines={[<><K c={KW}>if</K> condition:</>, <>{"    "}<K c={FN}>statement</K></>, <><K c={KW}>else</K>:</>, <>{"    "}<K c={FN}>statement</K></>]} ring={C.blue} fs={52} />
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[3]} />
      <Sfx name="whoosh" at={L[4]} vol={0.3} />
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="if_else.py" code={CODE} typing={[{ from: L[4] + 8, to: L[5] - 4, upto: 6 }]}
          hl={[{ line: 0, from: L[6], to: L[8] }, { line: 2, from: L[8], to: L[9] }, { line: 3, from: L[9], to: L[10], color: C.green }, { line: 4, from: L[10], to: L[11], color: C.amber }, { line: 5, from: L[10], to: L[11], color: C.amber }]}
          term={[{ at: r1, lines: t1 }, { at: r2, lines: t2 }]} />
      </Reveal>
      <Reveal at={L[6]} out={L[7] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="take the user’s age" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[7]} out={L[8] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="input() → string" size={30} color={C.rose} /><span style={{ fontSize: 34, fontWeight: 900 }}>+</span><Pill text="int() → number for comparison" size={30} solid color={C.cyan} /></div></Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Python checks:  age >= 18 ?" size={34} solid color={C.cyan} /></Reveal>
      <Reveal at={L[9]} out={L[10] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="TRUE → if block runs" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[10]} out={L[11] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="otherwise → else block runs" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[12]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Example 1:  age 20  →  eligible ✓" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[13]} out={L[14] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Example 2:  age 15  →  not eligible ✗" size={34} solid color={C.rose} /></Reveal>
      <Reveal at={L[14]} dir="scale" style={{ left: 1100, top: 800 }}><Pill text="⚠️ Important point" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[15]} dir="up" style={{ left: 110, top: 800 }}><Pill text="else has NO condition" size={34} solid color={C.violet} /></Reveal>
      <Reveal at={L[16]} dir="up" style={{ left: 560, top: 800 }}><Pill text="runs when the related if is false" size={30} color={C.sub} /></Reveal>
      <Sfx name="click" at={r1} vol={0.4} /><Sfx name="click" at={r2} vol={0.4} /><Sfx name="chime" at={L[12]} vol={0.3} /><Sfx name="pop" at={L[15]} />
    </>
  );
};
