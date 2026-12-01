import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const A = ['a = int(input("Enter first number: "))', 'b = int(input("Enter second number: "))', "", "total = a + b", "", 'print("Total:", total)'];
const B = ['a = float(input("Enter first number: "))', 'b = float(input("Enter second number: "))', "", 'print("Total:", a + b)'];

export const F06: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[5].lines, dur);
  const aEnd = L[11] - 4;
  const aRun = L[9];
  const tA: TL[] = [{ t: "python add_numbers.py", at: aRun, kind: "cmd" }, { t: "Enter first number: ", at: aRun + 38, kind: "ask", ans: "10", ansAt: aRun + 44 }, { t: "Enter second number: ", at: aRun + 64, kind: "ask", ans: "20", ansAt: aRun + 70 }, { t: "Total: 30", at: aRun + 94, kind: "ok" }];
  const bRun = L[12] + Math.round((L[13] - L[12]) * 0.5);
  const tB: TL[] = [{ t: "python add_numbers.py", at: bRun, kind: "cmd" }, { t: "Enter first number: ", at: bRun + 38, kind: "ask", ans: "10.5", ansAt: bRun + 44 }, { t: "Enter second number: ", at: bRun + 66, kind: "ask", ans: "20.5", ansAt: bRun + 74 }, { t: "Total: 31.0", at: bRun + 100, kind: "ok" }];
  return (
    <>
      <StageHeading title="Accepting Numbers from Users" te="Users నుంచి numbers తీసుకోవడం" accent={C.cyan} no="INPUT + int()" />
      <Reveal at={L[1]} out={L[2] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Goal: user enters 2 numbers → program shows the sum" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="whoosh" at={4} vol={0.3} />
      <Reveal at={4} out={aEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="add_numbers.py" code={A} typing={[{ from: 14, to: L[2] - 6, upto: 6 }]}
          hl={[{ line: 0, from: L[2], to: L[6] }, { line: 1, from: L[6], to: L[7] }, { line: 3, from: L[7], to: L[8] }, { line: 5, from: L[8], to: L[9] }]} term={[{ at: aRun, lines: tA }]} />
      </Reveal>
      <Reveal at={L[3]} out={L[6] - 4} dir="up" style={{ left: 110, top: 800 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontWeight: 900, fontSize: 34 }}>
          <Reveal at={L[3]} dir="scale" style={{ position: "relative" as const }}><Pill text="input()  gets the value" size={30} solid color={C.blue} /></Reveal>
          <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}><span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>➜<Pill text="int()  converts it" size={30} solid color={C.cyan} /></span></Reveal>
          <Reveal at={L[5]} dir="scale" style={{ position: "relative" as const }}><span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>➜<Pill text="stored in  a" size={30} solid color={C.green} /></span></Reveal>
        </div>
      </Reveal>
      <Reveal at={L[6]} out={L[7] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="same process for  b" size={32} solid color={C.cyan} /></Reveal>
      <Reveal at={L[7]} out={L[8] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="a + b   →   stored in  total" size={32} solid color={C.violet} /></Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="print()  shows the result" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[10]} out={aEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ 10 + 20 = 30  — now it adds numbers!" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={aRun} vol={0.4} /><Sfx name="chime" at={aRun + 94} vol={0.4} />
      {/* float version */}
      <Sfx name="whoosh" at={L[11]} vol={0.3} />
      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="add_numbers.py" code={B} typing={[{ from: L[11] + 10, to: L[12] - 4, upto: 4 }]} hl={[{ line: 0, from: L[12], to: L[13] }, { line: 1, from: L[12], to: L[13] }]} term={[{ at: bRun, lines: tB }]} />
      </Reveal>
      <Reveal at={L[11]} out={L[12] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Decimal numbers — let’s try!" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[12]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="int()" size={34} color={C.rose} /><span style={{ fontSize: 34, fontWeight: 900 }}>➜ use ➜</span><Pill text="float()" size={34} solid color={C.green} /></div></Reveal>
      <Reveal at={L[13]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ Numerical input from users → calculations" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={bRun} vol={0.4} /><Sfx name="chime" at={bRun + 100} vol={0.4} />
    </>
  );
};
