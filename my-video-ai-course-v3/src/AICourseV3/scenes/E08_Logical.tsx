import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const CODE = ["age = 20", "", "print(age > 18 and age < 30)", "print(age < 18 or age > 18)", "print(not age > 18)"];
const TV: React.FC<{ v: boolean }> = ({ v }) => <span style={{ display: "inline-block", padding: "4px 16px", borderRadius: 12, background: v ? `${C.green}22` : `${C.rose}22`, border: `3px solid ${v ? C.green : C.rose}`, color: v ? C.green : C.rose, fontFamily: MONO, fontSize: 30, fontWeight: 900 }}>{v ? "True" : "False"}</span>;
const CARDS = [
  { t: "AND", d: "Both conditions must be True", c: C.blue, line: 3, rows: [[true, true, true], [true, false, false], [false, false, false]], op: "and", rl: [4, 4, 4] },
  { t: "OR", d: "At least one condition must be True", c: C.violet, line: 5, rows: [[true, false, true], [false, true, true], [false, false, false]], op: "or", rl: [6, 6, 6] },
  { t: "NOT", d: "Reverses the result", c: C.green, line: 7, rows: [[true, null, false], [false, null, true]], op: "not", rl: [9, 10] },
];

export const E08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  const cardsEnd = L[11] - 4;
  const typeEnd = L[11] + Math.round((L[12] - L[11]) * 0.5);
  const run = typeEnd + 4;
  const o1 = Math.max(L[12], run + 40);
  const term: TL[] = [{ t: "python logical.py", at: run, kind: "cmd" }, { t: "True", at: o1, kind: "ok" }, { t: "True", at: Math.max(L[13], o1 + 8), kind: "ok" }, { t: "False", at: Math.max(L[15], o1 + 16), kind: "ok" }];
  return (
    <>
      <StageHeading title="Logical Operators" te="Logical Operators" accent={C.blue} no="AND · OR · NOT" />
      {CARDS.map((c, i) => (
        <React.Fragment key={c.t}>
          <Sfx name="pop" at={L[c.line]} />
          <Reveal at={L[c.line]} out={cardsEnd} dir="up" style={{ left: 110 + i * 590, top: 210 }}>
            <Card w={550} h={440} ring={f >= L[c.line] && f < L[c.line] + 120 ? c.c : undefined}>
              <div style={{ fontFamily: MONO, fontSize: 84, fontWeight: 900, color: c.c, lineHeight: 1 }}>{c.t.toLowerCase()}</div>
              <div style={{ fontSize: 30, fontWeight: 800, margin: "6px 0 20px", minHeight: 74, lineHeight: 1.2 }}>{c.d}</div>
              {c.rows.map((r, k) => (
                <Reveal key={k} at={L[c.rl[k]] + k * 12} dir="left" dist={30} style={{ position: "relative" as const, marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 30, fontWeight: 800 }}>
                    <TV v={r[0] as boolean} />{c.op !== "not" ? <><span style={{ fontFamily: MONO, color: c.c }}>{c.op}</span><TV v={r[1] as boolean} /></> : <span style={{ fontFamily: MONO, color: c.c }}>→ not →</span>}{c.op !== "not" && <span style={{ fontFamily: MONO }}>→</span>}<TV v={r[2] as boolean} />
                  </div>
                </Reveal>
              ))}
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Sfx name="whoosh" at={L[11]} vol={0.3} />
      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="logical.py" code={CODE} typing={[{ from: L[11] + 10, to: typeEnd, upto: 5 }]}
          hl={[{ line: 2, from: L[12], to: L[13] }, { line: 3, from: L[13], to: L[14] }, { line: 4, from: L[14], to: L[16] }]}
          term={[{ at: run, lines: term }]} />
      </Reveal>
      <Reveal at={L[12]} out={L[13] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="True and True  →  True" size={36} solid color={C.blue} /></Reveal>
      <Reveal at={L[13]} out={L[14] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="False or True  →  True" size={36} solid color={C.violet} /></Reveal>
      <Reveal at={L[14]} out={L[15] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="age > 18  →  True" size={36} solid color={C.cyan} /></Reveal>
      <Reveal at={L[15]} out={L[16] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="not True  →  False" size={36} solid color={C.green} /></Reveal>
      <Reveal at={L[16]} dir="up" style={{ left: 110, top: 800 }}><Pill text="Used in conditions & decisions — coming soon ➜" size={32} solid color={C.sub} /></Reveal>
      <Sfx name="click" at={run} vol={0.4} /><Sfx name="chime" at={L[16]} vol={0.3} />
    </>
  );
};
