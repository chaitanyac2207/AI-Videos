import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const WORD = "PYTHON";
const NEGC = [C.violet, C.violet, C.violet, C.violet, C.violet, C.rose];

/** word boxes with index labels (+ and -) */
const Letters: React.FC<{ y: number; s: number; at: number; pos: (i: number) => number; neg: (i: number) => number | null; hi?: [number, number] | null; hiColor?: string }> = ({ y, s, at, pos, neg, hi, hiColor = C.cyan }) => {
  const f = useCurrentFrame();
  const size = 110 * s, gap = 24 * s, total = 6 * size + 5 * gap, x0 = 960 - total / 2;
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1920 }}>
      {WORD.split("").map((ch, i) => {
        const inHi = hi && i >= hi[0] && i <= hi[1];
        const op = easeOut(prog(f, at + i * 4, at + i * 4 + 10));
        const pa = pos(i), na = neg(i);
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * (size + gap), top: 0, width: size, opacity: op }}>
            <div style={{ height: 40 * s, textAlign: "center", fontFamily: MONO, fontSize: 38 * s, fontWeight: 900, color: C.blue, opacity: f >= pa ? 1 : 0, transform: `scale(${f >= pa ? 1 : 0.6})` }}>{i}</div>
            <div style={{ height: size, borderRadius: 22 * s, background: inHi ? hiColor : "#fff", border: `${5 * s}px solid ${inHi ? hiColor : C.blue}`, boxShadow: inHi ? `0 0 ${12 + 12 * pulse(f, 30)}px ${hiColor}` : `0 10px 24px ${C.blue}22`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 70 * s, fontWeight: 900, color: inHi ? "#fff" : C.ink }}>{ch}</div>
            <div style={{ height: 44 * s, marginTop: 6, textAlign: "center", fontFamily: MONO, fontSize: 36 * s, fontWeight: 900, color: NEGC[i], opacity: na !== null && f >= na ? 1 : 0, transform: `scale(${na !== null && f >= na ? 1 : 0.6})` }}>{i - 6}</div>
          </div>
        );
      })}
    </div>
  );
};

const C1 = ['word = "PYTHON"', "", "print(word[0])", "print(word[1])", "print(word[-1])"];
const C2 = ['word = "PYTHON"', "", "print(word[0:3])", "print(word[2:5])"];

export const F08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  const p1End = L[11] - 4;
  const t1End = L[11] + Math.round((L[12] - L[11]) * 0.55), r1 = t1End + 2;
  const tm1: TL[] = [{ t: "python strings.py", at: r1, kind: "cmd" }, { t: "P", at: r1 + 40, kind: "ok" }, { t: "Y", at: r1 + 50, kind: "ok" }, { t: "N", at: r1 + 60, kind: "ok" }];
  const p2End = L[12] + 56, p3End = L[16] - 4;
  const t2End = L[16] + Math.round((L[17] - L[16]) * 0.55), r2 = t2End + 2;
  const tm2: TL[] = [{ t: "python strings.py", at: r2, kind: "cmd" }, { t: "PYT", at: Math.max(L[17] + 20, r2 + 40), kind: "ok" }, { t: "THO", at: Math.max(L[19] + 10, r2 + 50), kind: "ok" }];
  const hi2: [number, number] | null = f >= L[17] && f < L[19] ? [0, 2] : f >= L[19] && f < L[21 - 0] + 400 ? [2, 4] : null;
  const posAt = (i: number) => (i === 0 ? L[4] : i === 1 ? L[5] : i === 2 ? L[6] : L[7]);
  return (
    <>
      <StageHeading title="String Indexing & Slicing" te="Indexing & Slicing" accent={C.blue} no="STRINGS" />
      {/* P1 large letters */}
      <Reveal at={L[0]} out={p1End} dir="right" style={{ left: 110, top: 190 }}><Pill text="Indexing = accessing ONE character of a string" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[2]} out={p1End} dir="left" style={{ left: 1140, top: 190 }}><Pill text="Index starts from 0" size={32} solid color={C.green} /></Reveal>
      {f < p1End + 12 && <div style={{ opacity: f > p1End ? 1 - (f - p1End) / 12 : 1 }}><Letters y={330} s={1.3} at={L[3]} pos={posAt} neg={(i) => (f >= L[9] ? L[9] + i * 8 : null)} /></div>}
      <Reveal at={L[8]} out={p1End} dir="up" style={{ left: 110, top: 740 }}><Pill text="Negative indexing — count from the END" size={32} solid color={C.violet} /></Reveal>
      <Reveal at={L[10]} out={p1End} dir="up" style={{ left: 1100, top: 740 }}><Pill text="last character = -1" size={32} solid color={C.rose} /></Reveal>
      {[4, 5, 6].map((n, i) => <Sfx key={n} name="pop" at={L[n]} vol={0.4 - i * 0.05} />)}
      <Sfx name="whoosh" at={L[8]} vol={0.3} />
      {/* P2 code 1 */}
      <Sfx name="whoosh" at={L[11]} vol={0.3} />
      <Reveal at={L[11]} out={p2End} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="strings.py" code={C1} typing={[{ from: L[11] + 8, to: t1End, upto: 5 }]} term={[{ at: r1, lines: tm1 }]} h={440} />
      </Reveal>
      {f >= L[11] && f < p2End + 12 && <div style={{ opacity: f > p2End ? 1 - (f - p2End) / 12 : 1 }}><Letters y={660} s={0.62} at={L[11]} pos={() => L[11]} neg={() => L[11]} /></div>}
      <Sfx name="click" at={r1} vol={0.4} />
      {/* P3 slicing explanation */}
      <Reveal at={L[12] + 60} out={p3End} dir="up" style={{ left: 110, top: 200 }}><Pill text="Slicing = extracting a PART of a string" size={34} solid color={C.cyan} /></Reveal>
      <Reveal at={L[14]} out={p3End} dir="scale" style={{ left: 410, top: 330 }}><Card w={1100} h={190} ring={C.blue} style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontFamily: MONO, fontSize: 96, fontWeight: 900 }}>string<span style={{ color: C.blue }}>[</span><span style={{ color: C.green }}>start</span><span style={{ color: C.blue }}>:</span><span style={{ color: C.rose }}>end</span><span style={{ color: C.blue }}>]</span></div></Card></Reveal>
      <Reveal at={L[15]} out={p3End} dir="left" style={{ left: 410, top: 570 }}><Card w={530} h={170} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 56 }}>●</div><div style={{ fontSize: 34, fontWeight: 900, color: C.green }}>start  →  INCLUDED ✓</div></Card></Reveal>
      <Reveal at={L[15] + 16} out={p3End} dir="right" style={{ left: 980, top: 570 }}><Card w={530} h={170} ring={C.rose} style={{ textAlign: "center" }}><div style={{ fontSize: 56 }}>○</div><div style={{ fontSize: 34, fontWeight: 900, color: C.rose }}>end  →  NOT included ✗</div></Card></Reveal>
      <Sfx name="pop" at={L[14]} /><Sfx name="pop" at={L[15]} /><Sfx name="pop" at={L[15] + 16} />
      {/* P4 code 2 */}
      <Sfx name="whoosh" at={L[16]} vol={0.3} />
      <Reveal at={L[16]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="strings.py" code={C2} typing={[{ from: L[16] + 8, to: t2End, upto: 4 }]} hl={[{ line: 2, from: L[17], to: L[19] }, { line: 3, from: L[19], to: L[21] + 600 }]} term={[{ at: r2, lines: tm2 }]} h={440} />
      </Reveal>
      {f >= L[16] && <Letters y={660} s={0.62} at={L[16]} pos={() => L[16]} neg={() => L[16]} hi={hi2} hiColor={f >= L[19] ? C.violet : C.cyan} />}
      <Reveal at={L[17]} out={L[18] - 4} dir="up" style={{ left: 110, top: 820 }}><Pill text="[0:3]  →  index 0, 1, 2   (3 is NOT included)" size={30} solid color={C.cyan} /></Reveal>
      <Reveal at={L[18]} out={L[19] - 4} dir="up" style={{ left: 110, top: 820 }}><Pill text="result:  PYT" size={34} solid color={C.green} /></Reveal>
      <Reveal at={L[19]} out={L[20] - 4} dir="up" style={{ left: 110, top: 820 }}><Pill text="[2:5]  →  index 2, 3, 4   (5 is NOT included)" size={30} solid color={C.violet} /></Reveal>
      <Reveal at={L[20]} dir="scale" style={{ left: 110, top: 820 }}><Pill text="result:  THO   ✔ that is string slicing" size={32} solid color={C.green} /></Reveal>
      <Sfx name="click" at={r2} vol={0.4} /><Sfx name="chime" at={L[20]} vol={0.35} />
    </>
  );
};
