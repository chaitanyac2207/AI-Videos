import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";

const RECAP = [{ k: "if", d: "runs when the condition is TRUE", c: C.blue, line: 1 }, { k: "else", d: "runs when the related if is FALSE", c: C.cyan, line: 2 }, { k: "elif", d: "checks MANY conditions", c: C.violet, line: 3 }, { k: "nested if", d: "an if INSIDE another if", c: C.green, line: 4 }, { k: "and · or · not", d: "combine multiple conditions", c: C.amber, line: 5 }];
const TASKS = [
  { t: "Task 1: Even or Odd", d: "Take a number — is it even or odd?", h: "Hint: modulus operator  %", c: C.blue, a: 8, b: 9, hint: 10 },
  { t: "Task 2: Largest of 3 numbers", d: "Take three numbers — display the largest", h: "Hint: if, elif, else", c: C.cyan, a: 11, b: 12, hint: 13 },
  { t: "Task 3: Simple Login System", d: "Take username & password — check both", h: "Use conditional statements", c: C.violet, a: 14, b: 15, hint: 16 },
];

export const G10: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[9].lines, dur);
  return (
    <>
      <StageHeading title="Summary & Homework" te="Summary & Homework" accent={C.blue} no="REVISION" />
      <Sfx name="whoosh" at={L[0]} vol={0.3} />
      {RECAP.map((r, i) => (
        <React.Fragment key={r.k}>
          <Sfx name="pop" at={L[r.line]} vol={0.4} />
          <Reveal at={L[r.line]} dir="up" style={{ left: 110 + i * 340, top: 200 }}>
            <Card w={320} h={190} pad={14} ring={f >= L[r.line] && f < L[r.line] + 70 ? r.c : undefined} style={{ textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 900, color: r.c, letterSpacing: 3 }}>{i + 1}</div><div style={{ fontFamily: MONO, fontSize: r.k.length > 8 ? 30 : 50, fontWeight: 900, color: r.c }}>{r.k}</div><div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.2, marginTop: 6 }}>{r.d}</div></Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[6]} dir="down" style={{ left: 110, top: 430 }}><Pill text="✍️ HOMEWORK — try these 3 programs yourself" size={34} solid color={C.amber} /></Reveal>
      {TASKS.map((t, i) => (
        <React.Fragment key={t.t}>
          <Sfx name="pop" at={L[t.a]} />
          <Reveal at={L[t.a]} dir="up" style={{ left: 110 + i * 590, top: 520 }}>
            <Card w={550} h={290} ring={t.c}>
              <div style={{ fontSize: 36, fontWeight: 900, color: t.c, lineHeight: 1.1 }}>{t.t}</div>
              <Reveal at={L[t.b]} dir="up" dist={20} style={{ position: "relative" as const, marginTop: 14 }}><div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25 }}>{t.d}</div></Reveal>
              <Reveal at={L[t.hint]} dir="scale" style={{ position: "relative" as const, marginTop: 18 }}><Pill text={`💡 ${t.h}`} size={25} solid color={t.c} /></Reveal>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[17]} dir="scale" style={{ left: 0, top: 835, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Write the programs yourself — don’t copy the examples! 💪" size={32} solid color={C.green} /></div></Reveal>
      <Sfx name="chime" at={L[17]} vol={0.35} />
    </>
  );
};
