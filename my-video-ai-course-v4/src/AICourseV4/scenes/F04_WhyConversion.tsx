import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const A = ['age = input("Enter your age: ")', "", "print(type(age))"];
const B = ['a = input("Enter first number: ")', 'b = input("Enter second number: ")', "", "print(a + b)"];

export const F04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);
  const ovEnd = L[3] - 4, aEnd = L[8] - 4;
  const aType = L[3] + 6, aTypeEnd = L[3] + Math.round((L[4] - L[3]) * 0.75);
  const aRun = aTypeEnd + 2;
  const tA: TL[] = [{ t: "python age.py", at: aRun, kind: "cmd" }, { t: "Enter your age: ", at: aRun + 38, kind: "ask", ans: "20", ansAt: aRun + 46 }, { t: "<class 'str'>", at: Math.max(L[4] + 30, aRun + 72), kind: "ok" }];
  const bTypeEnd = L[8] + Math.round((L[9] - L[8]) * 0.8);
  const bRun = L[9] + 6;
  const tB: TL[] = [{ t: "python add.py", at: bRun, kind: "cmd" }, { t: "Enter first number: ", at: bRun + 36, kind: "ask", ans: "10", ansAt: bRun + 44 }, { t: "Enter second number: ", at: bRun + 66, kind: "ask", ans: "20", ansAt: bRun + 74 }, { t: "1020", at: Math.max(L[11], bRun + 96), kind: "ok" }];
  return (
    <>
      <StageHeading title="Why Type Conversion?" te="Type Conversion ఎందుకు?" accent={C.cyan} no="IMPORTANT" />
      {/* concept */}
      <Reveal at={L[0] + 4} out={ovEnd} dir="down" style={{ left: 0, top: 200, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "18px 50px", borderRadius: 40, background: C.rose, color: "#fff", fontSize: 54, fontWeight: 900, boxShadow: `0 0 ${14 + 16 * pulse(f, 40)}px ${C.rose}88` }}>⚠️ INPUT RETURNS A STRING</span></div></Reveal>
      <Reveal at={L[1]} out={ovEnd} dir="right" style={{ left: 110, top: 380 }}><Card w={880} h={120} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}><div style={{ padding: "30px 34px", fontFamily: MONO, fontSize: 40, color: "#DDEBFF" }}>age = <span style={{ color: "#FCD34D" }}>input</span>(<span style={{ color: "#86EFAC" }}>"Enter your age: "</span>)</div></Card></Reveal>
      <Reveal at={L[1] + 14} out={ovEnd} dir="left" style={{ left: 1030, top: 380 }}><Card w={780} h={120} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36, fontWeight: 800 }}><span style={{ fontSize: 50 }}>⌨️</span>User types: <span style={{ fontFamily: MONO, color: C.blue, fontSize: 48 }}>20</span></Card></Reveal>
      <Reveal at={L[2]} out={ovEnd} dir="up" style={{ left: 410, top: 560 }}><Card w={1100} h={190} ring={C.rose} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}><div style={{ fontSize: 34, fontWeight: 800 }}>Python stores it as</div><div style={{ fontFamily: MONO, fontSize: 80, fontWeight: 900, color: C.rose }}>"20"</div><Pill text="string (text)" size={30} solid color={C.rose} /></Card></Reveal>
      <Sfx name="impact" at={L[0] + 4} vol={0.35} /><Sfx name="pop" at={L[1]} /><Sfx name="pop" at={L[2]} />
      {/* example A */}
      <Sfx name="whoosh" at={L[3]} vol={0.3} />
      <Reveal at={L[3]} out={aEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="age.py" code={A} typing={[{ from: aType, to: aTypeEnd, upto: 3 }]} hl={[{ line: 2, from: L[4], to: L[8] }]} term={[{ at: aRun, lines: tA }]} />
      </Reveal>
      <Reveal at={L[5]} out={L[8] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="we entered the number 20" size={30} solid color={C.blue} /><span style={{ fontSize: 34, fontWeight: 900 }}>→</span><Pill text="type is str (string)" size={30} solid color={C.rose} /></div></Reveal>
      <Reveal at={L[6]} out={L[7] - 4} dir="scale" style={{ left: 1500, top: 800 }}><Pill text="Why? 🤔" size={36} solid color={C.amber} /></Reveal>
      <Reveal at={L[7]} out={L[8] - 4} dir="up" style={{ left: 1000, top: 800 }}><Pill text="input() always returns text" size={30} solid color={C.violet} /></Reveal>
      <Sfx name="click" at={aRun} vol={0.4} /><Sfx name="pop" at={L[6]} />
      {/* example B */}
      <Sfx name="whoosh" at={L[8]} vol={0.3} />
      <Reveal at={L[8]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="add.py" code={B} typing={[{ from: L[8] + 8, to: bTypeEnd, upto: 4 }]} hl={[{ line: 3, from: L[11], to: L[15] }]} term={[{ at: bRun, lines: tB }]} />
      </Reveal>
      <Reveal at={L[8]} out={L[10] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Goal: add two numbers entered by the user" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[11]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="10 + 20" size={34} color={C.blue} /><span style={{ fontSize: 34, fontWeight: 900 }}>→</span><Pill text="1020 ✗  not 30" size={34} solid color={C.rose} /></div></Reveal>
      <Reveal at={L[13]} out={L[15] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text='both values are strings:  "10"  and  "20"' size={32} solid color={C.violet} /></Reveal>
      <Reveal at={L[14]} dir="up" style={{ left: 110, top: 800 }}><Pill text={'"10" + "20"  =  "1020"   (text is joined, not added)'} size={32} solid color={C.rose} /></Reveal>
      <Reveal at={L[15]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="Solution ➜ TYPE CONVERSION" size={38} solid color={C.green} /></Reveal>
      <Sfx name="click" at={bRun} vol={0.4} /><Sfx name="impact" at={L[11]} vol={0.3} /><Sfx name="chime" at={L[15]} vol={0.35} />
    </>
  );
};
