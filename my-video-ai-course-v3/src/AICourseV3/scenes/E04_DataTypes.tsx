import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Pop, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage, outLines } from "../lesson";
import { TL } from "../mock";

const CODE = ["age = 20", "marks = 92.5", 'name = "Chaitanya"', "is_passed = True", "", "print(age)", "print(marks)", "print(name)", "print(is_passed)", "", "print(type(age))", "print(type(marks))", "print(type(name))", "print(type(is_passed))"];
const TYPES = [
  { t: "Integer", e: ["25", "100", "-5"], py: "int", c: C.blue, line: 4, ex: 6, d: "Whole numbers — no decimal point" },
  { t: "Float", e: ["92.5", "10.5", "3.14"], py: "float", c: C.cyan, line: 7, ex: 9, d: "Numbers with a decimal point" },
  { t: "String", e: ['"Hello"', '"Python"', '"AI"'], py: "str", c: C.violet, line: 10, ex: 12, d: "Text — inside quotes" },
  { t: "Boolean", e: ["True", "False"], py: "bool", c: C.green, line: 14, ex: 16, d: "Only True or False" },
];

export const E04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);
  const cardsEnd = L[17] - 4;
  const set1: TL[] = [{ t: "python datatypes.py", at: L[22], kind: "cmd" }, ...outLines(["20", "92.5", "Chaitanya", "True"], L[23], 7)];
  const set2: TL[] = [{ t: "python datatypes.py", at: L[27] - 20, kind: "cmd" }, ...outLines(["20", "92.5", "Chaitanya", "True"], L[27] + 8, 4),
    { t: "<class 'int'>", at: L[28], kind: "ok" }, { t: "<class 'float'>", at: L[29], kind: "ok" }, { t: "<class 'str'>", at: L[30], kind: "ok" }, { t: "<class 'bool'>", at: L[31], kind: "ok" }];
  return (
    <>
      <StageHeading title="Python Data Types" te="Python Data Types" accent={C.cyan} no="DATA TYPES" />
      <Reveal at={L[1]} out={cardsEnd} dir="right" style={{ left: 110, top: 190 }}><Pill text="Data type = the kind of value a variable stores" size={32} solid color={C.blue} /></Reveal>
      {TYPES.map((t, i) => (
        <React.Fragment key={t.t}>
          <Sfx name="pop" at={L[t.line]} />
          <Reveal at={L[t.line]} out={cardsEnd} dir="up" style={{ left: 110 + i * 430, top: 270 }}>
            <Card w={400} h={450} ring={f >= L[t.line] && f < L[t.line + 3] ? t.c : undefined}>
              <div style={{ fontSize: 22, fontWeight: 900, color: t.c, letterSpacing: 3 }}>TYPE {i + 1}</div>
              <div style={{ fontSize: 56, fontWeight: 900, margin: "6px 0 4px" }}>{t.t}</div>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: t.c, marginBottom: 12 }}>{t.py}</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: C.sub, lineHeight: 1.25, minHeight: 66 }}>{t.d}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>{t.e.map((x, k) => <Reveal key={x} at={L[t.ex] + k * 10} dir="scale" style={{ position: "relative" as const }}><div style={{ padding: "10px 22px", borderRadius: 16, background: `${t.c}18`, border: `3px solid ${t.c}`, fontFamily: MONO, fontSize: 34, fontWeight: 900 }}>{x}</div></Reveal>)}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[13]} out={cardsEnd} dir="up" style={{ left: 1120, top: 830 }}><Pill text='strings: single or double quotes' size={26} color={C.violet} /></Reveal>
      <Reveal at={L[16]} out={cardsEnd} dir="up" style={{ left: 110, top: 830 }}><Pill text="e.g. has the student passed?  →  True / False" size={26} color={C.green} /></Reveal>
      <Sfx name="whoosh" at={L[17]} vol={0.3} />
      {/* code */}
      <Reveal at={L[17]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="datatypes.py" code={CODE} typing={[{ from: L[17] + 20, to: L[18] - 4, upto: 9 }, { from: L[26], to: L[27] - 24, upto: 14 }]}
          hl={[{ line: 0, from: L[18], to: L[19] }, { line: 1, from: L[19], to: L[20] }, { line: 2, from: L[20], to: L[21] }, { line: 3, from: L[21], to: L[22] }, { line: 10, from: L[28], to: L[29] }, { line: 11, from: L[29], to: L[30] }, { line: 12, from: L[30], to: L[31] }, { line: 13, from: L[31], to: L[32] }]}
          term={[{ at: L[22], lines: set1 }, { at: L[27] - 20, lines: set2 }]} />
      </Reveal>
      {[["age", "integer", C.blue, 18], ["marks", "float", C.cyan, 19], ["name", "string", C.violet, 20], ["is_passed", "Boolean", C.green, 21]].map(([v, t, c, ln], i) => <Reveal key={v as string} at={L[ln as number]} out={L[22] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={`${v}  →  ${t}`} size={34} solid color={c as string} /></Reveal>)}
      <Reveal at={L[25]} out={L[27]} dir="up" style={{ left: 110, top: 800 }}><Pill text="type()  — built-in function to check a data type" size={32} solid color={C.amber} /></Reveal>
      <Reveal at={L[28]} dir="none" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 16 }}>{[["int", "integer", C.blue, 28], ["float", "decimal number", C.cyan, 29], ["str", "string", C.violet, 30], ["bool", "Boolean", C.green, 31]].map(([a, b, c, ln]) => <Pop key={a as string} at={L[ln as number]}><Pill text={`${a} = ${b}`} size={30} solid color={c as string} /></Pop>)}</div></Reveal>
      <Sfx name="click" at={L[22]} vol={0.4} /><Sfx name="click" at={L[27] - 20} vol={0.4} /><Sfx name="chime" at={L[23] + 14} vol={0.3} /><Sfx name="chime" at={L[32]} vol={0.4} />
    </>
  );
};
