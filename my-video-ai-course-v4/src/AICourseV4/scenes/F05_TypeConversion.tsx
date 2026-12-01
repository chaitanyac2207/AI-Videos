import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog } from "../ui";
import { CodeStage, outLines } from "../lesson";
import { TL } from "../mock";

const CODE = ['a = "20"', 'b = "92.5"', "c = 100", "", "x = int(a)", "y = float(b)", "z = str(c)", "", "print(x, type(x))", "print(y, type(y))", "print(z, type(z))"];
const CONV = [
  { fn: "int()", from: '"20"', to: "20", ft: "str", tt: "int", qFrom: 1, c: C.blue, line: 3, ex: 5 },
  { fn: "float()", from: '"92.5"', to: "92.5", ft: "str", tt: "float", qFrom: 1, c: C.cyan, line: 6, ex: 8 },
  { fn: "str()", from: "100", to: '"100"', ft: "int", tt: "str", qFrom: 0, c: C.violet, line: 9, ex: 11 },
];
const NOTE: [number, string, string][] = [[14, 'a  =  "20"  (string)', C.blue], [15, "int(a)  →  integer", C.blue], [16, 'b  =  "92.5"  (string)', C.cyan], [17, "float(b)  →  decimal value", C.cyan], [18, "c  =  100  (integer)", C.violet], [19, "str(c)  →  text", C.violet]];

export const F05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);
  const cardsEnd = L[12] - 4, stageEnd = L[23] - 4;
  const term: TL[] = [{ t: "python type_conversion.py", at: L[20], kind: "cmd" }, ...outLines(["20 <class 'int'>", "92.5 <class 'float'>", "100 <class 'str'>"], L[21], 14)];
  return (
    <>
      <StageHeading title="Type Conversion" te="Type Conversion" accent={C.blue} no="int · float · str" />
      <Reveal at={L[0]} out={cardsEnd} dir="right" style={{ left: 110, top: 190 }}><Pill text="Type conversion = changing a value from one data type to another" size={30} solid color={C.blue} /></Reveal>
      {CONV.map((c, i) => {
        const p = easeOut(prog(f, L[c.ex], L[c.ex] + 40));
        const q = c.qFrom ? 1 - p : p; // opacity of quote marks
        const num = (txt: string) => txt.replace(/"/g, "");
        return (
          <React.Fragment key={c.fn}>
            <Sfx name="pop" at={L[c.line]} />
            <Reveal at={L[c.line]} out={cardsEnd} dir="up" style={{ left: 110 + i * 590, top: 270 }}>
              <Card w={550} h={500} ring={f >= L[c.line] && f < L[c.line] + 150 ? c.c : undefined} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: c.c, letterSpacing: 3 }}>FUNCTION {i + 1}</div>
                <div style={{ fontFamily: MONO, fontSize: 86, fontWeight: 900, color: c.c, margin: "8px 0 20px" }}>{c.fn}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 22, minHeight: 150 }}>
                  <div style={{ opacity: 1 - p * 0.65, fontFamily: MONO, fontSize: 58, fontWeight: 900 }}>{c.from}<div style={{ fontSize: 24, color: C.sub }}>{c.ft}</div></div>
                  <div style={{ fontSize: 56, fontWeight: 900, color: c.c }}>➜</div>
                  <div style={{ opacity: 0.25 + 0.75 * p, fontFamily: MONO, fontSize: 58, fontWeight: 900, color: c.c, transform: `scale(${0.85 + 0.15 * p})` }}>
                    <span style={{ opacity: c.qFrom ? 1 - q : q }}>{c.qFrom ? "" : '"'}</span>{num(c.to)}<span style={{ opacity: c.qFrom ? 1 - q : q }}>{c.qFrom ? "" : '"'}</span>
                    <div style={{ fontSize: 24, color: C.sub }}>{p > 0.5 ? c.tt : c.ft}</div>
                  </div>
                </div>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Sfx name="whoosh" at={L[12]} vol={0.3} />
      <Reveal at={L[12]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="type_conversion.py" code={CODE} typing={[{ from: L[12] + 10, to: L[14] - 8, upto: 11 }]}
          hl={[{ line: 0, from: L[14], to: L[15] }, { line: 4, from: L[15], to: L[16] }, { line: 1, from: L[16], to: L[17] }, { line: 5, from: L[17], to: L[18] }, { line: 2, from: L[18], to: L[19] }, { line: 6, from: L[19], to: L[20] }, { line: 8, from: L[21], to: L[22] }, { line: 9, from: L[21] + 14, to: L[22] }, { line: 10, from: L[21] + 28, to: L[22] }]}
          term={[{ at: L[20], lines: term }]} fs={31} lh={40} />
      </Reveal>
      {NOTE.map(([ln, t, c], i) => <Reveal key={ln} at={L[ln]} out={(NOTE[i + 1] ? L[NOTE[i + 1][0]] : L[20]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t} size={34} solid color={c} /></Reveal>)}
      <Reveal at={L[20]} out={L[22] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Run the program" size={34} solid color={C.amber} /></Reveal>
      <Reveal at={L[22]} out={stageEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ 3 values converted" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={L[20]} vol={0.4} /><Sfx name="chime" at={L[21]} vol={0.35} />
      {/* ValueError */}
      <Reveal at={L[23]} dir="scale" style={{ left: 260, top: 230 }}>
        <Card w={1400} h={520} ring={C.rose} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.rose, letterSpacing: 2 }}>⚠️ REMEMBER</div>
          <div style={{ fontSize: 44, fontWeight: 800, margin: "10px 0 24px" }}>Conversion works only if the value suits the target type</div>
          <Reveal at={L[24]} dir="up" style={{ position: "relative" as const }}><div style={{ display: "inline-block", padding: "20px 40px", borderRadius: 20, background: "#0F2A5C", fontFamily: MONO, fontSize: 52, color: "#DDEBFF", textAlign: "left" }}>int(<span style={{ color: "#86EFAC" }}>"Hello"</span>)</div></Reveal>
          <Reveal at={L[24] + 22} dir="up" style={{ position: "relative" as const, marginTop: 24 }}><Pill text="ValueError — not a valid number!" size={44} solid color={C.rose} /></Reveal>
        </Card>
      </Reveal>
      <Sfx name="impact" at={L[24] + 22} vol={0.4} />
    </>
  );
};
