import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const A = ['name = input("Enter your name: ")', "", 'print("Your name is:", name)'];
const B = ['name = input("Enter your name: ")', 'city = input("Enter your city: ")', "", 'print("Name:", name)', 'print("City:", city)'];
const NOTES: [number, string, string][] = [[1, "name  =  a variable", C.blue], [2, "input()  =  the function we use", C.cyan], [3, "message shown to the user", C.violet], [4, "⏳ program WAITS for the user", C.amber], [5, "↵ user presses Enter", C.green], [6, "value is stored in  name", C.blue], [7, "print() displays the name", C.cyan]];

export const F03: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[2].lines, dur);
  const aEnd = L[10] - 4;
  const runA = L[8];
  const tA: TL[] = [{ t: "python user_input.py", at: runA, kind: "cmd" }, { t: "Enter your name: ", at: runA + 38, kind: "ask", ans: "Chaitanya", ansAt: runA + 50 }, { t: "Your name is: Chaitanya", at: Math.max(L[9], runA + 80), kind: "ok" }];
  const runB = L[13];
  const tB: TL[] = [{ t: "python user_input.py", at: runB, kind: "cmd" }, { t: "Enter your name: ", at: runB + 38, kind: "ask", ans: "Chaitanya", ansAt: runB + 48 }, { t: "Enter your city: ", at: runB + 78, kind: "ask", ans: "Kavali", ansAt: runB + 88 }, { t: "", at: runB + 112 }, { t: "Name: Chaitanya", at: runB + 112, kind: "ok" }, { t: "City: Kavali", at: runB + 126, kind: "ok" }];
  return (
    <>
      <StageHeading title="The input() Function" te="input() Function" accent={C.blue} no="INPUT" />
      <Sfx name="whoosh" at={4} vol={0.3} />
      <Reveal at={4} out={aEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="user_input.py" code={A} typing={[{ from: 14, to: L[1] - 10, upto: 3 }]}
          hl={[{ line: 0, from: L[1], to: L[7] }, { line: 2, from: L[7], to: L[8] }]} term={[{ at: runA, lines: tA }]} />
      </Reveal>
      {NOTES.map(([ln, t, c], i) => <Reveal key={ln} at={L[ln]} out={(NOTES[i + 1] ? L[NOTES[i + 1][0]] : L[8]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t} size={34} solid color={c} /></Reveal>)}
      <Reveal at={L[9]} out={aEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ The program took the user’s name and displayed it" size={32} solid color={C.green} /></Reveal>
      <Sfx name="click" at={runA} vol={0.4} /><Sfx name="chime" at={L[9]} vol={0.35} />
      {/* two values */}
      <Sfx name="whoosh" at={L[10]} vol={0.3} />
      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="user_input.py" code={B} typing={[{ from: L[10] + 10, to: L[11] - 4, upto: 5 }]}
          hl={[{ line: 0, from: L[11], to: L[13] }, { line: 1, from: L[11], to: L[13] }]} term={[{ at: runB, lines: tB }]} />
      </Reveal>
      <Reveal at={L[11]} out={L[12] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14 }}><Pill text="ask for name" size={32} solid color={C.blue} /><Pill text="ask for city" size={32} solid color={C.cyan} /></div></Reveal>
      <Reveal at={L[12]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14 }}><Pill text="name  →  variable 1" size={32} solid color={C.blue} /><Pill text="city  →  variable 2" size={32} solid color={C.cyan} /></div></Reveal>
      <Reveal at={L[14]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ Many values can be taken from one user" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={runB} vol={0.4} /><Sfx name="chime" at={L[14]} vol={0.35} />
    </>
  );
};
