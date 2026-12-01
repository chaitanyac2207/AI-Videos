import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";
import { K, KW, FN, RunCard, Snippet } from "../cond";

const CODE = ['marks = int(input("Enter your marks: "))', "", "if marks >= 90:", '    print("Grade A")', "elif marks >= 75:", '    print("Grade B")', "elif marks >= 50:", '    print("Grade C")', "else:", '    print("Grade F")'];
const BANDS = [{ g: "F", r: "below 50", w: 833, c: C.rose, line: 6 }, { g: "C", r: "50 – 74", w: 425, c: C.amber, line: 5 }, { g: "B", r: "75 – 89", w: 255, c: C.cyan, line: 4 }, { g: "A", r: "90+", w: 187, c: C.green, line: 3 }];
const RUNS = [["95", "Grade A", C.green], ["80", "Grade B", C.cyan], ["60", "Grade C", C.amber], ["35", "Grade F", C.rose]];

export const G05: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[4].lines, dur);
  const p1End = L[13] - 4, stageEnd = L[23] - 4;
  const r = L[15];
  const term: TL[] = [{ t: "python grade.py", at: r, kind: "cmd" }, { t: "Enter your marks: ", at: r + 38, kind: "ask", ans: "80", ansAt: r + 46 }, { t: "Grade B", at: Math.max(L[21], r + 70), kind: "ok" }];
  return (
    <>
      <StageHeading title="The if-elif-else Statement" te="if-elif-else Statement" accent={C.blue} no="elif" />
      <Reveal at={L[0]} out={L[9] - 4} dir="right" style={{ left: 110, top: 190 }}><Pill text="Student grading system  ·  Marks → Grade" size={32} solid color={C.blue} /></Reveal>
      {/* grade bands */}
      {BANDS.slice().reverse().map((b, i) => {
        const x = 110 + BANDS.slice().reverse().slice(0, i).reduce((a, q) => a + q.w, 0);
        return (
          <React.Fragment key={b.g}>
            <Sfx name="pop" at={L[b.line]} vol={0.4} />
            <Reveal at={L[b.line]} out={L[9] - 4} dir="up" style={{ left: x, top: 320 }}>
              <div style={{ width: b.w - 6, height: 250, borderRadius: 24, background: `${b.c}22`, border: `5px solid ${b.c}`, textAlign: "center", paddingTop: 30, boxSizing: "border-box" }}><div style={{ fontFamily: MONO, fontSize: 96, fontWeight: 900, color: b.c, lineHeight: 1 }}>{b.g}</div><div style={{ fontSize: b.w < 300 ? 26 : 34, fontWeight: 900, marginTop: 8 }}>{b.r}</div></div>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Reveal at={L[7]} out={L[9] - 4} dir="up" style={{ left: 110, top: 640 }}><Card w={900} h={150} ring={C.violet} style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 36, fontWeight: 900 }}><span style={{ fontSize: 66 }}>🤔</span>Can ONE if + ONE else solve this?</Card></Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="left" style={{ left: 1060, top: 640 }}><Card w={750} h={150} ring={C.rose} style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 34, fontWeight: 900, color: C.rose }}><span style={{ fontSize: 66 }}>✗</span>Not easily — many conditions!</Card></Reveal>
      <Reveal at={L[9]} out={p1End} dir="scale" style={{ left: 110, top: 250 }}><Card w={820} h={420} ring={C.cyan} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 150, fontWeight: 900, color: C.cyan, lineHeight: 1.1 }}>elif</div><div style={{ fontSize: 56, fontWeight: 900 }}>= “else if”</div><Reveal at={L[11]} dir="up" style={{ position: "relative" as const, marginTop: 16 }}><Pill text="check MANY conditions" size={36} solid color={C.blue} /></Reveal></Card></Reveal>
      <Snippet at={L[12]} out={p1End} x={1000} y={250} w={810} title="Syntax" lines={[<><K c={KW}>if</K> condition1:</>, <>{"    "}<K c={FN}>statement1</K></>, <><K c={KW}>elif</K> condition2:</>, <>{"    "}<K c={FN}>statement2</K></>, <><K c={KW}>elif</K> condition3:</>, <>{"    "}<K c={FN}>statement3</K></>, <><K c={KW}>else</K>:</>, <>{"    "}<K c={FN}>statement4</K></>]} ring={C.blue} fs={40} />
      <Sfx name="pop" at={L[9]} /><Sfx name="pop" at={L[12]} />
      {/* code + execution trace */}
      <Sfx name="whoosh" at={L[13]} vol={0.3} />
      <Reveal at={L[13]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="grade.py" code={CODE} typing={[{ from: L[13] + 8, to: L[15] - 6, upto: 10 }]}
          hl={[{ line: 0, from: L[15], to: L[16] }, { line: 2, from: L[16], to: L[17] }, { line: 2, from: L[17], to: L[18], color: C.rose }, { line: 4, from: L[18], to: L[20] }, { line: 4, from: L[20], to: L[21], color: C.green }, { line: 5, from: L[21], to: L[22], color: C.green }, ...[6, 7, 8, 9].map((n) => ({ line: n, from: L[22], to: L[23], color: C.rose }))]}
          term={[{ at: r, lines: term }]} />
      </Reveal>
      <Reveal at={L[15]} out={L[16] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="user enters  marks = 80" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[16]} out={L[17] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="1st check:  marks >= 90 ?" size={34} solid color={C.cyan} /></Reveal>
      <Reveal at={L[17]} out={L[18] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="80 >= 90  →  False ✗" size={34} solid color={C.rose} /></Reveal>
      <Reveal at={L[18]} out={L[19] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="so → go to the next condition ⬇" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[19]} out={L[20] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="2nd check:  marks >= 75 ?" size={34} solid color={C.cyan} /></Reveal>
      <Reveal at={L[20]} out={L[21] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="80 >= 75  →  True ✓" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[21]} out={L[22] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="display  Grade B" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[22]} out={stageEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="first TRUE found → the rest are SKIPPED" size={34} solid color={C.rose} /></Reveal>
      <Sfx name="click" at={r} vol={0.4} /><Sfx name="impact" at={L[17]} vol={0.25} /><Sfx name="chime" at={L[20]} vol={0.35} />
      {/* different values */}
      <Reveal at={L[23]} dir="right" style={{ left: 110, top: 190 }}><Pill text="Run with different values" size={30} solid color={C.blue} /></Reveal>
      {RUNS.map(([m, g, c], k) => <RunCard key={m} at={L[23] + k * 26} x={110 + k * 430} y={270} w={400} h={250} title={`marks = ${m}`} rows={[{ t: "Enter your marks: ", ans: m }, { t: g, c: "#4ADE80" }]} ring={c} fs={28} />)}
      {RUNS.map(([m], k) => <Sfx key={m} name="pop" at={L[23] + k * 26} vol={0.3} />)}
      <Reveal at={L[24]} dir="up" style={{ left: 110, top: 590 }}><Pill text="⚠️ Important point" size={32} solid color={C.amber} /></Reveal>
      <Reveal at={L[25]} dir="up" style={{ left: 110, top: 660 }}><Card w={820} h={140} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 900 }}><span style={{ fontSize: 56 }}>⬇</span>Conditions are checked from TOP to BOTTOM</Card></Reveal>
      <Reveal at={L[26]} dir="up" style={{ left: 980, top: 660 }}><Card w={830} h={140} ring={C.green} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 900, lineHeight: 1.2 }}><span style={{ fontSize: 56 }}>✅</span>First TRUE block runs · all others are skipped</Card></Reveal>
      <Reveal at={L[27]} dir="up" style={{ left: 110, top: 830 }}><Pill text="We assume marks are valid (0–100) here" size={28} color={C.sub} /></Reveal>
      <Reveal at={L[28]} dir="up" style={{ left: 880, top: 830 }}><Pill text="Input validation comes in the next example ➜" size={28} color={C.sub} /></Reveal>
      <Sfx name="pop" at={L[25]} /><Sfx name="pop" at={L[26]} />
    </>
  );
};
