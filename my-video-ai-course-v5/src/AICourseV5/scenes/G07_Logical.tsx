import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const A = ["attendance = 80", "marks = 60", "", "if attendance >= 75 and marks >= 35:", '    print("Eligible for exam")', "else:", '    print("Not eligible for exam")'];
const B = ["age = 17", "has_permission = True", "", "if age >= 18 or has_permission:", '    print("Allowed")', "else:", '    print("Not allowed")'];
const OPS = [{ k: "and", d: "ALL conditions true", c: C.blue, e: "✅ + ✅" }, { k: "or", d: "AT LEAST ONE true", c: C.violet, e: "✅ / ✅" }, { k: "not", d: "REVERSES a Boolean", c: C.green, e: "🔄" }];

export const G07: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[6].lines, dur);
  const topEnd = L[7] - 4, aEnd = L[10] - 4, bEnd = L[12] - 4;
  const tA: TL[] = [{ t: "python exam.py", at: L[8], kind: "cmd" }, { t: "Eligible for exam", at: L[8] + 44, kind: "ok" }];
  const tB: TL[] = [{ t: "python permission.py", at: L[11], kind: "cmd" }, { t: "Allowed", at: L[11] + 44, kind: "ok" }];
  return (
    <>
      <StageHeading title="Logical Operators in Conditions" te="Conditions లో Logical Operators" accent={C.blue} no="and · or · not" />
      <Reveal at={L[0]} out={topEnd} dir="right" style={{ left: 110, top: 190 }}><Pill text="Learned in Video 3  ➜  now used with if statements" size={30} solid color={C.cyan} /></Reveal>
      {OPS.map((o, i) => (
        <React.Fragment key={o.k}>
          <Sfx name="pop" at={L[3] + i * 8} vol={0.4} />
          <Reveal at={L[3] + i * 8} out={topEnd} dir="up" style={{ left: 110 + i * 590, top: 270 }}>
            <Card w={550} h={250} ring={o.c} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 100, fontWeight: 900, color: o.c, lineHeight: 1 }}>{o.k}</div><div style={{ fontSize: 32, fontWeight: 900, marginTop: 10 }}>{o.d}</div><div style={{ fontSize: 40, marginTop: 6 }}>{o.e}</div></Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[5]} out={topEnd} dir="up" style={{ left: 110, top: 570 }}><Pill text="A student is eligible for the exam only when…" size={32} solid color={C.amber} /></Reveal>
      <Reveal at={L[6]} out={topEnd} dir="up" style={{ left: 110, top: 650 }}><Card w={1700} h={140} ring={C.amber} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: 40, fontWeight: 900 }}><span style={{ color: C.blue }}>Attendance ≥ 75</span><span style={{ fontFamily: MONO, color: C.violet, fontSize: 56 }}>AND</span><span style={{ color: C.cyan }}>Marks ≥ 35</span></Card></Reveal>
      <Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[6]} />
      {/* code A */}
      <Sfx name="whoosh" at={L[7]} vol={0.3} />
      <Reveal at={L[7]} out={aEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="exam.py" code={A} typing={[{ from: L[7] + 8, to: L[8] - 4, upto: 7 }]} hl={[{ line: 3, from: L[8], to: L[10], color: C.cyan }]} term={[{ at: L[8], lines: tA }]} />
      </Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="and  →  BOTH conditions must be true" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[9]} out={aEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="or  →  at least ONE true is enough" size={34} solid color={C.violet} /></Reveal>
      {/* code B */}
      <Sfx name="whoosh" at={L[10]} vol={0.3} />
      <Reveal at={L[10]} out={bEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="permission.py" code={B} typing={[{ from: L[10] + 8, to: L[11] - 4, upto: 7 }]} hl={[{ line: 3, from: L[11], to: L[12], color: C.green }, { line: 1, from: L[11], to: L[12], color: C.green }]} term={[{ at: L[11], lines: tB }]} />
      </Reveal>
      <Reveal at={L[11]} out={bEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="has_permission = True  →  program displays  Allowed" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={L[8]} vol={0.4} /><Sfx name="click" at={L[11]} vol={0.4} /><Sfx name="chime" at={L[8] + 44} vol={0.3} />
      {/* remember */}
      <Reveal at={L[12]} dir="down" style={{ left: 110, top: 200 }}><Pill text="Remember" size={36} solid color={C.blue} /></Reveal>
      {[["and", "ALL conditions must be true", C.blue, 13, "🟩🟩 → ✅"], ["or", "AT LEAST ONE condition must be true", C.violet, 14, "🟩⬜ → ✅"], ["not", "REVERSES a Boolean condition", C.green, 15, "True → False"]].map(([k, d, c, ln, e], i) => (
        <React.Fragment key={k as string}>
          <Sfx name="pop" at={L[ln as number]} />
          <Reveal at={L[ln as number]} dir="up" style={{ left: 110 + i * 590, top: 300 }}><Card w={550} h={400} ring={c as string} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 110, fontWeight: 900, color: c as string }}>{k as string}</div><div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.2, margin: "10px 0 20px" }}>{d as string}</div><div style={{ fontSize: 54 }}>{e as string}</div></Card></Reveal>
        </React.Fragment>
      ))}
    </>
  );
};
