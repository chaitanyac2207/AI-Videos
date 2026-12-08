import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  StageHeading,
  TryItSceneView,
  V9Props,
  sceneMeta,
} from "../ui";

const boxPos: React.CSSProperties = {
  position: "absolute",
  left: 96,
  top: 162,
  width: 1728,
  height: 555,
};

export const S44: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.rose} bg="#0F172A">
            <Pill text="MISTAKE 1: MISMATCHED QUOTES" color={C.rose} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: "#FCA5A5", marginTop: 34 }}>
              print("Hello')
            </div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: "#F87171", marginTop: 24 }}>
              SyntaxError: unterminated string literal
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="FIX: MATCH BOTH ENDS" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: "#4ADE80", marginTop: 34 }}>
              print("Hello")
              <br />
              print('Hello')
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S45: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.rose} bg="#0F172A">
            <Pill text="MISTAKE 2: UNESCAPED INNER QUOTE" color={C.rose} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: "#FCA5A5", marginTop: 34 }}>
              print("She said "hello"")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: "#F87171", marginTop: 24 }}>
              SyntaxError: invalid syntax
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.green} bg="#0F172A">
            <Pill text={'FIX: OUTER \' OR ESCAPE \\"'} color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: "#4ADE80", marginTop: 34, lineHeight: 1.6 }}>
              {`print('She said "hello"')`}
              <br />
              {`print("She said \\"hello\\"")`}
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S46: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const habits = [
    { tag: "HABIT 1", title: "Type quotes in pairs", desc: 'Type "" first, then step inside and write text.', color: C.blue },
    { tag: "HABIT 2", title: "Watch VS Code color", desc: "If the next line turns string-colored, a quote is missing!", color: C.amber },
    { tag: "HABIT 3", title: "Run your file often", desc: "Catch syntax errors immediately after every 3-4 lines.", color: C.green },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {habits.map((h, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={390} pad={36} ring={h.color}>
              <Pill text={h.tag} color={h.color} solid size={22} />
              <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 26 }}>
                {h.title}
              </div>
              <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.sub, marginTop: 18, lineHeight: 1.4 }}>
                {h.desc}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S47: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const S48: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const items = [
    'Strings wrap text in matching "..." or \'...\' quotes',
    'Escapes: \\n (new line), \\t (tab), \\\\ (backslash), r"..." (raw path)',
    'Multi-line strings use """...""" ; commas add a space in print()',
    'sep="..." changes item separator; end="..." changes line ending',
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
        {items.map((txt, i) => (
          <Reveal key={i} at={at(Math.min(i, 2))} dir="up">
            <Card w="100%" pad={24} ring={C.green}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <Pill text={`✓ ${i + 1}`} color={C.green} solid size={22} />
                <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.ink }}>{txt}</div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S49: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const plan = [
    { when: "DAY 1", task: "Run strings_intro.py, escapes.py, and sep_end.py yourself", color: C.blue },
    { when: "1 WEEK", task: "Write 5 print() lines from memory using \\n, \\t, sep, and end", color: C.violet },
    { when: "1 MONTH", task: "Spot and fix broken quotes & Windows paths in 5 seconds", color: C.green },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {plan.map((p, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={380} pad={38} ring={p.color}>
              <Pill text={p.when} color={p.color} solid size={24} />
              <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.ink, marginTop: 32, lineHeight: 1.4 }}>
                {p.task}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S50: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Reveal at={at(0)} dir="up" style={{ width: "100%" }}>
          <Card w="100%" h={400} pad={46} ring={C.violet}>
            <Pill text="UP NEXT: VIDEO 10" color={C.violet} solid size={24} />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 28 }}>
              Comments & Clean Coding Habits
            </div>
            <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.sub, marginTop: 20 }}>
              Learn how # comments, clear naming, and small daily habits make your AI scripts easy to read.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S51: React.FC<V9Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Video 9 Complete: Strings, Quotes, Escapes & Print Mastery!"
    cards={[
      { icon: '""', sub: "Match quotes & handle inner quotes safely", color: C.blue, pill: "QUOTES" },
      { icon: "\\n", sub: "Use \\n, \\t, \\\\ and raw r\"...\" for paths", color: C.violet, pill: "ESCAPES" },
      { icon: "sep", sub: "Format outputs cleanly with sep and end", color: C.green, pill: "PRINT" },
    ]}
  />
);

export const S52: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Reveal at={at(0)} dir="up" style={{ width: "100%" }}>
          <Card w="100%" h={430} pad={48} ring={C.violet} bg="#0F172A">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, height: "100%", justifyContent: "center" }}>
              <Pill text="NEXT: VIDEO 10" color={C.violet} solid size={24} />
              <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: "#FFFFFF" }}>
                Video 10 — Comments & Habits for Readable Code
              </div>
              <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 800, color: "#38BDF8" }}>
                మళ్ళీ కలుద్దాం! (See you in the next video!)
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH6_MAP: Record<string, React.FC<V9Props>> = {
  s44: S44,
  s45: S45,
  s46: S46,
  s47: S47,
  s48: S48,
  s49: S49,
  s50: S50,
  s51: S51,
  s52: S52,
};
