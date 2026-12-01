import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { K, KW, STR, FN, NUM, Snippet } from "../cond";

const Bad: React.FC<{ at: number; out: number; x: number; y: number; w: number; title: string; lines: React.ReactNode[]; fs?: number }> = ({ at, out, x, y, w, title, lines, fs = 40 }) => (
  <Snippet at={at} out={out} x={x} y={y} w={w} title={`✗ ${title}`} lines={lines} ring={C.rose} fs={fs} />
);
const Good: React.FC<{ at: number; out: number; x: number; y: number; w: number; title: string; lines: React.ReactNode[]; fs?: number }> = ({ at, out, x, y, w, title, lines, fs = 40 }) => (
  <Snippet at={at} out={out} x={x} y={y} w={w} title={`✓ ${title}`} lines={lines} ring={C.green} fs={fs} />
);
const Title: React.FC<{ at: number; out: number; text: string; color: string }> = ({ at, out, text, color }) => (
  <Reveal at={at} out={out} dir="right" style={{ left: 110, top: 200 }}><Pill text={text} size={38} solid color={color} /></Reveal>
);

export const G09: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[8].lines, dur);
  const e1 = L[4] - 4, e2 = L[7] - 4, e3 = L[11] - 4, e4 = 1e9;
  const W = 820, X2 = 990, Y = 300;
  return (
    <>
      <StageHeading title="Common Mistakes" te="Common Mistakes & Important Points" accent={C.cyan} no="AVOID" />
      <Reveal at={L[0]} out={L[1] + 20} dir="up" style={{ left: 110, top: 320 }}><Card w={1700} h={200} ring={C.amber} style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 24, fontSize: 56, fontWeight: 900 }}><span style={{ fontSize: 90 }}>⚠️</span>4 common mistakes to avoid</Card></Reveal>
      {/* 1 colon */}
      <Title at={L[1] + 20} out={e1} text="Mistake 1: Forgetting the colon" color={C.rose} />
      <Bad at={L[2]} out={e1} x={110} y={Y} w={W} title="Wrong" lines={[<><K c={KW}>if</K> age {">="} <K c={NUM}>18</K><K c={C.rose}>  ← no colon!</K></>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)</>]} />
      <Good at={L[3]} out={e1} x={X2} y={Y} w={W} title="Correct" lines={[<><K c={KW}>if</K> age {">="} <K c={NUM}>18</K><K c={C.green}>:</K></>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)</>]} />
      {/* 2 indentation */}
      <Title at={L[4]} out={e2} text="Mistake 2: Wrong indentation" color={C.rose} />
      <Bad at={L[5]} out={e2} x={110} y={Y} w={W} title="Wrong" lines={[<><K c={KW}>if</K> age {">="} <K c={NUM}>18</K>:</>, <><K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)<K c={C.rose}>  ← not indented!</K></>]} />
      <Good at={L[5] + 22} out={e2} x={X2} y={Y} w={W} title="Correct" lines={[<><K c={KW}>if</K> age {">="} <K c={NUM}>18</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)</>]} />
      <Reveal at={L[6]} out={e2} dir="scale" style={{ left: 110, top: 560 }}><Pill text="IndentationError ✗" size={44} solid color={C.rose} /></Reveal>
      {/* 3 = vs == */}
      <Title at={L[7]} out={e3} text="Mistake 3: Using  =  instead of  ==" color={C.rose} />
      <Bad at={L[7] + 18} out={e3} x={110} y={Y} w={W} title="Wrong" lines={[<><K c={KW}>if</K> age <K c={C.rose}>=</K> <K c={NUM}>18</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)</>]} />
      <Good at={L[8]} out={e3} x={X2} y={Y} w={W} title="Correct" lines={[<><K c={KW}>if</K> age <K c={C.green}>==</K> <K c={NUM}>18</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Eligible"</K>)</>]} />
      <Reveal at={L[9]} out={e3} dir="left" style={{ left: 110, top: 540 }}><Card w={820} h={190} ring={C.blue} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 90, fontWeight: 900, color: C.blue, lineHeight: 1 }}>=</div><div style={{ fontSize: 38, fontWeight: 900 }}>ASSIGNS a value</div></Card></Reveal>
      <Reveal at={L[10]} out={e3} dir="right" style={{ left: X2, top: 540 }}><Card w={820} h={190} ring={C.violet} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 90, fontWeight: 900, color: C.violet, lineHeight: 1 }}>==</div><div style={{ fontSize: 38, fontWeight: 900 }}>COMPARES two values</div></Card></Reveal>
      {/* 4 order */}
      <Title at={L[11]} out={e4} text="Mistake 4: Wrong condition order" color={C.rose} />
      <Reveal at={L[12]} out={e4} dir="up" style={{ left: 110, top: 275 }}><Pill text="Arrange grade conditions carefully" size={28} color={C.sub} /></Reveal>
      <Bad at={L[13]} out={e4} x={110} y={340} w={W} title="Wrong order" fs={34} lines={[<><K c={KW}>if</K> marks {">="} <K c={C.rose}>50</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Grade C"</K>)</>, <><K c={KW}>elif</K> marks {">="} <K c={NUM}>90</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Grade A"</K>)</>]} />
      <Reveal at={L[13] + 20} out={e4} dir="scale" style={{ left: 110, top: 700 }}><Card w={820} h={120} ring={C.rose} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 900 }}><span style={{ fontSize: 50 }}>🎓</span>marks = 95 → prints “Grade C” ✗</Card></Reveal>
      <Reveal at={L[14]} out={e4} dir="up" style={{ left: 110, top: 840 }}><Pill text="Python runs only the FIRST matching block" size={32} solid color={C.amber} /></Reveal>
      <Good at={L[15]} out={e4} x={X2} y={340} w={W} title="Correct order" fs={34} lines={[<><K c={KW}>if</K> marks {">="} <K c={C.green}>90</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Grade A"</K>)</>, <><K c={KW}>elif</K> marks {">="} <K c={NUM}>50</K>:</>, <>{"    "}<K c={FN}>print</K>(<K c={STR}>"Grade C"</K>)</>]} />
      <Reveal at={L[15] + 20} out={e4} dir="scale" style={{ left: X2, top: 700 }}><Card w={820} h={120} ring={C.green} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 900 }}><span style={{ fontSize: 50 }}>✅</span>Condition ORDER is very important!</Card></Reveal>
      {[1, 2, 3, 4].map((n) => <Sfx key={n} name="impact" at={[L[1] + 20, L[4], L[7], L[11]][n - 1]} vol={0.25} />)}
      <Sfx name="pop" at={L[2]} vol={0.3} /><Sfx name="chime" at={L[3]} vol={0.3} /><Sfx name="impact" at={L[6]} vol={0.3} /><Sfx name="chime" at={L[8]} vol={0.3} /><Sfx name="impact" at={L[13] + 20} vol={0.3} /><Sfx name="chime" at={L[15]} vol={0.35} />
    </>
  );
};
