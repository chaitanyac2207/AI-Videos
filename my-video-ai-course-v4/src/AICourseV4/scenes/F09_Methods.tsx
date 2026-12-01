import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";
import { useCurrentFrame } from "remotion";

const CODE = ['text = "  hello python  "', "", "print(text.upper())", "print(text.lower())", "print(text.title())", "print(text.strip())", 'print(text.replace("python", "AI"))', "print(len(text))"];
const Vis: React.FC<{ s: string; c?: string }> = ({ s, c = C.ink }) => (
  <span style={{ fontFamily: MONO, fontWeight: 900, color: c, whiteSpace: "pre" }}>{s.split("").map((ch, i) => ch === " " ? <span key={i} style={{ color: "#9DB4D6", opacity: 0.7 }}>·</span> : <span key={i}>{ch}</span>)}</span>
);
const M = [
  { n: "upper()", d: "all UPPERCASE", r: "  HELLO PYTHON  ", c: C.blue, line: 2, rl: 3 }, { n: "lower()", d: "all lowercase", r: "  hello python  ", c: C.cyan, line: 4, rl: 5 },
  { n: "title()", d: "First Letter Of Each Word", r: "  Hello Python  ", c: C.violet, line: 6, rl: 7 }, { n: "strip()", d: "removes spaces at the start & end", r: "hello python", c: C.green, line: 8, rl: 9 },
  { n: "replace()", d: "replaces one part with another", r: "  hello AI  ", c: C.amber, line: 10, rl: 11 }, { n: "len()", d: "number of characters", r: "16", c: C.rose, line: 12, rl: 12 },
];

export const F09: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[8].lines, dur);
  const cardsEnd = L[13] - 4;
  const tEnd = L[13] + Math.round((L[14] - L[13]) * 0.8);
  const run = L[14] + 4;
  const outs = [L[16], L[17], L[18], L[19], L[20], L[21]];
  const term: TL[] = [{ t: "python methods.py", at: run, kind: "cmd" }, { t: "  HELLO PYTHON  ", at: Math.max(outs[0], run + 40), kind: "ok" }, { t: "  hello python  ", at: Math.max(outs[1], run + 46), kind: "ok" }, { t: "  Hello Python  ", at: outs[2], kind: "ok" }, { t: "hello python", at: outs[3], kind: "ok" }, { t: "  hello AI  ", at: outs[4], kind: "ok" }, { t: "16", at: outs[5], kind: "ok" }];
  return (
    <>
      <StageHeading title="Useful String Methods" te="String Methods" accent={C.cyan} no="METHODS" />
      <Reveal at={L[1]} out={cardsEnd} dir="down" style={{ left: 110, top: 190 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text='text = "  hello python  "' size={28} solid color={C.blue} /><Pill text="· = space" size={24} color={C.sub} /></div></Reveal>
      {M.map((m, i) => {
        const p = easeOut(prog(f, L[m.rl], L[m.rl] + 24));
        return (
          <React.Fragment key={m.n}>
            <Sfx name="pop" at={L[m.line]} vol={0.4} />
            <Reveal at={L[m.line]} out={cardsEnd} dir="up" style={{ left: 110 + (i % 3) * 590, top: 270 + Math.floor(i / 3) * 290 }}>
              <Card w={550} h={260} ring={f >= L[m.line] && f < L[m.line] + 130 ? m.c : undefined}>
                <div style={{ fontFamily: MONO, fontSize: 54, fontWeight: 900, color: m.c }}>{m.n}</div>
                <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, margin: "2px 0 14px" }}>{m.d}</div>
                <div style={{ fontSize: 30, opacity: 0.8 }}><Vis s={m.n === "len()" ? '"  hello python  "' : "  hello python  "} c={C.sub} /></div>
                <div style={{ fontSize: 44, marginTop: 8, opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>➜ <Vis s={m.r} c={m.c} /></div>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Sfx name="whoosh" at={L[13]} vol={0.3} />
      <Reveal at={L[13]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="methods.py" code={CODE} typing={[{ from: L[13] + 8, to: tEnd, upto: 8 }]}
          hl={[2, 3, 4, 5, 6, 7].map((ln, k) => ({ line: ln, from: outs[k], to: outs[k] + 120 }))} term={[{ at: run, lines: term }]} />
      </Reveal>
      {[["upper → UPPERCASE", C.blue], ["lower → lowercase", C.cyan], ["title → each word capitalized", C.violet], ["strip → spaces removed from both ends", C.green], ["replace → python becomes AI", C.amber], ["len → 16 characters (spaces included)", C.rose]].map(([t, c], k) => (
        <Reveal key={t as string} at={outs[k]} out={(outs[k + 1] ?? L[22]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t as string} size={34} solid color={c as string} /></Reveal>
      ))}
      <Reveal at={L[22]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="Very useful when processing text information ✓" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={run} vol={0.4} /><Sfx name="chime" at={L[22]} vol={0.35} />
    </>
  );
};
