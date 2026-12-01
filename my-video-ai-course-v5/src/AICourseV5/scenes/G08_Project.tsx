import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { CodeStage } from "../lesson";
import { RunCard } from "../cond";

const CODE = ['name = input("Enter student name: ")', 'marks = int(input("Enter marks: "))', "", 'print("\\nStudent Name:", name)', "", "if marks < 0 or marks > 100:", '    print("Invalid marks")', "elif marks >= 90:", '    print("Grade A")', '    print("Result: Pass")', "elif marks >= 75:", '    print("Grade B")', '    print("Result: Pass")', "elif marks >= 50:", '    print("Grade C")', '    print("Result: Pass")', "elif marks >= 35:", '    print("Grade D")', '    print("Result: Pass")', "else:", '    print("Grade F")', '    print("Result: Fail")'];
const TASKS = [{ t: "Accept the student’s name", e: "👤", line: 3 }, { t: "Accept the marks", e: "🔢", line: 4 }, { t: "Check whether the marks are VALID", e: "🛡️", line: 5 }, { t: "Display the result & grade", e: "🏅", line: 6 }];

export const G08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  const p1End = L[7] - 4, stageEnd = L[20] - 4;
  const H = (line: number, a: number, b: number, color?: string) => ({ line, from: L[a], to: L[b], color });
  return (
    <>
      <StageHeading title="Mini Project: Student Result System" te="Student Result System" accent={C.blue} no="PROJECT" />
      <Reveal at={L[2]} out={p1End} dir="right" style={{ left: 110, top: 190 }}><Pill text="Our program will…" size={30} solid color={C.blue} /></Reveal>
      {TASKS.map((t, i) => (
        <React.Fragment key={t.t}>
          <Sfx name="pop" at={L[t.line]} />
          <Reveal at={L[t.line]} out={p1End} dir="right" style={{ left: 110, top: 260 + i * 135 }}><Card w={820} h={110} pad={14} ring={C.cyan} style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ width: 64, height: 64, borderRadius: 32, background: C.blue, color: "#fff", fontSize: 34, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div><div style={{ fontSize: 50 }}>{t.e}</div><div style={{ fontSize: 32, fontWeight: 800 }}>{t.t}</div></Card></Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[1]} out={p1End} dir="left" style={{ left: 1000, top: 260 }}>
        <Card w={810} h={540} ring={C.violet}><div style={{ textAlign: "center", fontSize: 34, fontWeight: 900, color: C.violet, letterSpacing: 3 }}>🎓 STUDENT RESULT CARD</div>
          {[["Name", "Chaitanya", L[3]], ["Marks", "95", L[4]], ["Valid?", "✔ Yes", L[5]], ["Grade", "A", L[6]], ["Result", "Pass", L[6] + 12]].map(([k, v, at], i) => <Reveal key={k as string} at={at as number} dir="left" dist={30} style={{ position: "relative" as const, marginTop: 20 }}><div style={{ display: "flex", justifyContent: "space-between", padding: "14px 24px", borderRadius: 16, background: C.sky, fontSize: 38, fontWeight: 800 }}><span style={{ color: C.sub }}>{k as string}</span><span style={{ fontFamily: MONO, color: i >= 3 ? C.green : C.blue }}>{v as string}</span></div></Reveal>)}
        </Card>
      </Reveal>
      {/* code */}
      <Sfx name="whoosh" at={L[7]} vol={0.3} />
      <Reveal at={L[7]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="student_result.py" code={CODE} typing={[{ from: L[7] + 6, to: L[9] - 4, upto: 22 }]} fs={27} lh={34}
          hl={[H(0, 9, 10), H(1, 9, 10), H(3, 10, 11), H(5, 11, 12), H(6, 12, 13, C.rose), H(7, 13, 14, C.amber), H(7, 14, 15, C.green), H(8, 14, 15, C.green), H(9, 14, 15, C.green), H(10, 15, 16, C.green), H(11, 15, 16, C.green), H(12, 15, 16, C.green), H(13, 16, 17, C.green), H(14, 16, 17, C.green), H(15, 16, 17, C.green), H(16, 17, 18, C.green), H(17, 17, 18, C.green), H(18, 17, 18, C.green), H(19, 18, 20, C.rose), H(20, 18, 20, C.rose), H(21, 18, 20, C.rose)]} />
      </Reveal>
      {[[9, "take the name & marks", C.blue], [10, "display the student’s name", C.cyan], [11, "marks < 0  OR  marks > 100 ?", C.violet], [12, "either one true → “Invalid marks”", C.rose], [13, "else → check each grade condition", C.amber], [14, "90 or above → Grade A · Pass", C.green], [15, "75 – 89 → Grade B · Pass", C.green], [16, "50 – 74 → Grade C · Pass", C.green], [17, "35 – 49 → Grade D · Pass", C.green], [18, "otherwise → Grade F · Result: Fail", C.rose]].map(([ln, t, c], i, arr) => <Reveal key={ln as number} at={L[ln as number]} out={(arr[i + 1] ? L[(arr[i + 1] as unknown[])[0] as number] : L[19]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t as string} size={34} solid color={c as string} /></Reveal>)}
      <Reveal at={L[19]} out={stageEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="Run it with different inputs" size={34} solid color={C.amber} /></Reveal>
      {/* three runs */}
      <RunCard at={L[20]} x={110} y={220} w={550} h={470} title="Example 1" rows={[{ t: "Enter student name: ", ans: "Chaitanya" }, { t: "Enter marks: ", ans: "95" }, { t: "" }, { t: "Student Name: Chaitanya" }, { t: "Grade A", c: "#4ADE80" }, { t: "Result: Pass", c: "#4ADE80" }]} ring={C.green} fs={25} />
      <RunCard at={L[21]} x={685} y={220} w={550} h={470} title="Example 2" rows={[{ t: "Enter student name: ", ans: "Rahul" }, { t: "Enter marks: ", ans: "28" }, { t: "" }, { t: "Student Name: Rahul" }, { t: "Grade F", c: "#FB7185" }, { t: "Result: Fail", c: "#FB7185" }]} ring={C.rose} fs={25} />
      <RunCard at={L[22]} x={1260} y={220} w={550} h={470} title="Example 3" rows={[{ t: "Enter student name: ", ans: "Arun" }, { t: "Enter marks: ", ans: "110" }, { t: "" }, { t: "Student Name: Arun" }, { t: "Invalid marks", c: "#FCD34D" }]} ring={C.amber} fs={25} />
      <Sfx name="pop" at={L[20]} /><Sfx name="pop" at={L[21]} /><Sfx name="pop" at={L[22]} />
      <Reveal at={L[23]} dir="scale" style={{ left: 0, top: 730, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "16px 54px", borderRadius: 46, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 46, fontWeight: 900, boxShadow: `0 0 ${18 + 18 * pulse(f, 45)}px ${C.cyan}` }}>🎉 Congratulations!</span></div></Reveal>
      <Sfx name="chime" at={L[23]} vol={0.5} />
      <Reveal at={L[24]} out={L[25] - 4} dir="up" style={{ left: 110, top: 810 }}><Pill text="Our first decision-making application ✔" size={30} solid color={C.green} /></Reveal>
      <Reveal at={L[25]} dir="up" style={{ left: 110, top: 810 }}><Pill text="Note: marks must be a valid whole number" size={30} solid color={C.amber} /></Reveal>
      <Reveal at={L[26]} dir="up" style={{ left: 1000, top: 810 }}><Pill text="Exception handling — coming later ➜" size={30} color={C.sub} /></Reveal>
    </>
  );
};
