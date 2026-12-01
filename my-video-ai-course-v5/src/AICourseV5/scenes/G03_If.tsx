import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const CODE = ["age = 20", "", "if age >= 18:", '    print("You are eligible to vote")', "", 'print("Program completed")'];

export const G03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);
  const synEnd = L[9] - 4;
  const run1 = L[17], run2 = L[18] + 30;
  const t1: TL[] = [{ t: "python if_statement.py", at: run1, kind: "cmd" }, { t: "You are eligible to vote", at: run1 + 40, kind: "ok" }, { t: "Program completed", at: run1 + 54, kind: "ok" }];
  const t2: TL[] = [{ t: "python if_statement.py", at: run2, kind: "cmd" }, { t: "Program completed", at: Math.max(L[19], run2 + 40), kind: "ok" }];
  const hot = (a: number, b: number) => f >= a && f < b;
  return (
    <>
      <StageHeading title="The if Statement" te="if Statement" accent={C.blue} no="if" />
      <Reveal at={L[1]} out={synEnd} dir="right" style={{ left: 110, top: 190 }}><Pill text="Runs a block of code ONLY when the condition is true" size={30} solid color={C.blue} /></Reveal>
      {/* syntax */}
      <Reveal at={L[2]} out={synEnd} dir="up" style={{ left: 110, top: 290 }}>
        <Card w={900} h={300} pad={0} ring={C.blue} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontSize: 22, fontWeight: 800 }}>Syntax</div>
          <div style={{ padding: "26px 40px", fontFamily: MONO, fontSize: 64, lineHeight: 1.5, color: "#DDEBFF" }}>
            <div><span style={{ color: KW }}>if</span> <span style={{ color: hot(L[4], L[5]) ? C.cyan : "#DDEBFF", background: hot(L[4], L[5]) ? `${C.cyan}33` : "transparent", borderRadius: 8 }}>condition</span><span style={{ color: hot(L[5], L[6]) ? C.amber : "#DDEBFF", background: hot(L[5], L[6]) ? `${C.amber}44` : "transparent", borderRadius: 8, fontWeight: 900 }}>:</span></div>
            <div style={{ background: hot(L[6], L[9]) ? `${C.green}33` : "transparent", borderRadius: 8 }}>{"    "}<span style={{ color: "#FCD34D" }}>statement</span></div>
          </div>
        </Card>
      </Reveal>
      <Reveal at={L[3]} out={synEnd} dir="left" style={{ left: 1060, top: 290 }}><Pill text="Notice 2 things" size={32} solid color={C.amber} /></Reveal>
      <Reveal at={L[4]} out={synEnd} dir="left" style={{ left: 1060, top: 370 }}><Card w={750} h={110} ring={C.cyan} style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800 }}>① condition comes after <span style={{ fontFamily: MONO, color: KW, margin: "0 10px" }}>if</span></Card></Reveal>
      <Reveal at={L[5]} out={synEnd} dir="left" style={{ left: 1060, top: 510 }}><Card w={750} h={110} ring={C.amber} style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 800 }}>② a colon <span style={{ fontFamily: MONO, color: C.amber, fontSize: 56, margin: "0 12px" }}>:</span> at the end</Card></Reveal>
      <Reveal at={L[6]} out={synEnd} dir="up" style={{ left: 110, top: 640 }}>
        <Card w={1700} h={190} ring={C.green}><div style={{ fontSize: 34, fontWeight: 900, color: C.green }}>↦ INDENTATION</div><div style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1.3 }}>Leaving some spaces before the statement. Python uses indentation to know <span style={{ color: C.blue }}>which statements belong to which block</span>.</div></Card>
      </Reveal>
      <Sfx name="pop" at={L[3]} /><Sfx name="click" at={L[4]} vol={0.3} /><Sfx name="click" at={L[5]} vol={0.3} /><Sfx name="pop" at={L[6]} />
      {/* code */}
      <Sfx name="whoosh" at={L[9]} vol={0.3} />
      <Reveal at={L[9]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="if_statement.py" code={CODE} typing={[{ from: L[9] + 8, to: L[10] - 4, upto: 6 }]}
          edits={[{ line: 0, at: L[18] + 14, text: "age = 15" }]}
          hl={[{ line: 0, from: L[11], to: L[12] }, { line: 2, from: L[12], to: L[14] }, { line: 2, from: L[14], to: L[15], color: C.green }, { line: 3, from: L[15], to: L[16], color: C.green }, { line: 5, from: L[16], to: L[17] }, { line: 2, from: L[19], to: L[20], color: C.rose }, { line: 3, from: L[20], to: L[21], color: C.rose }]}
          term={[{ at: run1, lines: t1 }, { at: run2, lines: t2 }]} />
      </Reveal>
      <Reveal at={L[11]} out={L[12] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="age  →  20" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[12]} out={L[14] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Python checks:  age >= 18 ?" size={34} solid color={C.cyan} /></Reveal>
      <Reveal at={L[13]} out={L[14] - 4} dir="up" style={{ left: 760, top: 800 }}><Pill text="20 > 18" size={34} color={C.sub} /></Reveal>
      <Reveal at={L[14]} out={L[15] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="condition is TRUE ✓" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[15]} out={L[16] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="if block runs → message displayed" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[16]} out={L[17] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="last print() always runs" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[18]} out={L[19] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Change  age = 20  →  age = 15" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[19]} out={L[20] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="15 >= 18 ?  →  FALSE ✗" size={34} solid color={C.rose} /></Reveal>
      <Reveal at={L[20]} out={L[21] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="if block is SKIPPED" size={34} solid color={C.rose} /></Reveal>
      <Reveal at={L[21]} dir="scale" style={{ left: 110, top: 800 }}><div style={{ padding: "12px 34px", borderRadius: 40, background: C.blue, color: "#fff", fontSize: 32, fontWeight: 900, boxShadow: `0 0 ${14 + 16 * pulse(f, 40)}px ${C.cyan}` }}>if block runs ONLY when its condition is TRUE</div></Reveal>
      <Sfx name="click" at={run1} vol={0.4} /><Sfx name="click" at={run2} vol={0.4} /><Sfx name="chime" at={L[14]} vol={0.3} /><Sfx name="impact" at={L[19]} vol={0.25} /><Sfx name="chime" at={L[21]} vol={0.3} />
    </>
  );
};
const KW = "#F9A8D4";
