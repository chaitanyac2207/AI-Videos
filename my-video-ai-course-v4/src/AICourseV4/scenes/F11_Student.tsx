import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const CODE = ['name = input("Enter your name: ")', 'age = int(input("Enter your age: "))', 'marks = float(input("Enter your marks: "))', "", 'print("\\n--- STUDENT DETAILS ---")', 'print(f"Name: {name}")', 'print(f"Age: {age}")', 'print(f"Marks: {marks}")'];

export const F11: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[10].lines, dur);
  const stageEnd = L[15] - 4;
  const run = L[11];
  const term: TL[] = [
    { t: "python student_details.py", at: run, kind: "cmd" },
    { t: "Enter your name: ", at: run + 34, kind: "ask", ans: "Chaitanya", ansAt: run + 40 }, { t: "Enter your age: ", at: run + 70, kind: "ask", ans: "20", ansAt: run + 76 }, { t: "Enter your marks: ", at: run + 100, kind: "ask", ans: "92.5", ansAt: run + 106 },
    { t: "", at: run + 134 }, { t: "--- STUDENT DETAILS ---", at: run + 134, kind: "ok" }, { t: "Name: Chaitanya", at: run + 146, kind: "ok" }, { t: "Age: 20", at: run + 158, kind: "ok" }, { t: "Marks: 92.5", at: run + 170, kind: "ok" },
  ];
  return (
    <>
      <StageHeading title="Mini Project: Student Details" te="Student Details Program" accent={C.blue} no="PRACTICAL" />
      <Reveal at={6} out={L[4] - 4} dir="scale" style={{ left: 260, top: 330 }}>
        <Card w={1400} h={330} ring={C.blue} style={{ textAlign: "center", boxShadow: `0 0 ${20 + 24 * pulse(f, 50)}px ${C.cyan}77` }}><div style={{ fontSize: 100 }}>🎓</div><div style={{ fontSize: 62, fontWeight: 900 }}>LET’S BUILD A <span style={{ color: C.blue }}>STUDENT DETAILS PROGRAM</span></div><div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.sub, marginTop: 8 }}>student_details.py</div></Card>
      </Reveal>
      <Reveal at={L[2]} out={L[4] - 4} dir="up" style={{ left: 110, top: 700 }}><div style={{ display: "flex", gap: 16, alignItems: "center" }}><Pill text="asks: name · age · marks" size={32} solid color={C.cyan} /><span style={{ fontSize: 38, fontWeight: 900 }}>➜</span><Pill text="displays all the information" size={32} solid color={C.green} /></div></Reveal>
      <Sfx name="impact" at={6} vol={0.35} /><Sfx name="pop" at={L[2]} />
      <Sfx name="whoosh" at={L[4]} vol={0.3} />
      <Reveal at={L[4]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="student_details.py" code={CODE} typing={[{ from: L[4] + 10, to: L[5] - 6, upto: 8 }]}
          hl={[{ line: 0, from: L[5], to: L[6] }, { line: 1, from: L[6], to: L[7] }, { line: 2, from: L[7], to: L[8] }, { line: 4, from: L[8], to: L[10] }, { line: 5, from: L[10], to: L[11] }, { line: 6, from: L[10], to: L[11] }, { line: 7, from: L[10], to: L[11] }]}
          term={[{ at: run, lines: term }]} />
      </Reveal>
      {[[5, "line 1 → student name", C.blue], [6, "line 2 → age  +  int()", C.cyan], [7, "line 3 → marks  +  float()", C.violet], [8, "print a heading", C.amber]].map(([ln, t, c], i, arr) => <Reveal key={ln as number} at={L[ln as number]} out={(arr[i + 1] ? L[(arr[i + 1] as unknown[])[0] as number] : L[9]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t as string} size={34} solid color={c as string} /></Reveal>)}
      <Reveal at={L[9]} out={L[10] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="\n  =  new line" size={34} solid color={C.rose} /><Pill text="blank line before the heading" size={30} color={C.sub} /></div></Reveal>
      <Reveal at={L[10]} out={L[11] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="f-strings display the student information" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[12]} out={stageEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ Student details program created!" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={run} vol={0.4} /><Sfx name="chime" at={run + 134} vol={0.4} />
      {/* concepts combined */}
      <Reveal at={L[14]} dir="scale" style={{ left: 110, top: 220 }}>
        <Card w={1000} h={560} ring={C.blue}><div style={{ fontSize: 30, fontWeight: 900, color: C.blue, letterSpacing: 2, marginBottom: 14 }}>ONE SMALL APP COMBINES…</div>
          {["⌨️  User input", "🔄  Type conversion", "📦  Variables", "🔤  String formatting"].map((t, i) => <Reveal key={t} at={L[14] + 8 + i * 12} dir="left" dist={40} style={{ position: "relative" as const, marginBottom: 14 }}><div style={{ padding: "16px 24px", borderRadius: 18, background: `${[C.blue, C.cyan, C.violet, C.green][i]}16`, border: `3px solid ${[C.blue, C.cyan, C.violet, C.green][i]}`, fontSize: 38, fontWeight: 800 }}>{t}</div></Reveal>)}
        </Card>
      </Reveal>
      <Reveal at={L[15]} dir="left" style={{ left: 1160, top: 220 }}><Card w={650} h={270} ring={C.amber}><div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>⚠️ NOTE</div><div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.25, marginTop: 8 }}>age & marks must be valid numbers</div></Card></Reveal>
      <Reveal at={L[16]} dir="left" style={{ left: 1160, top: 520 }}><Card w={650} h={260} ring={C.cyan}><div style={{ fontSize: 30, fontWeight: 900, color: C.cyan }}>NEXT LESSONS</div><div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.25, marginTop: 8 }}>Handling invalid input & errors ➜</div></Card></Reveal>
      <Sfx name="pop" at={L[14]} /><Sfx name="pop" at={L[15]} /><Sfx name="pop" at={L[16]} />
    </>
  );
};
