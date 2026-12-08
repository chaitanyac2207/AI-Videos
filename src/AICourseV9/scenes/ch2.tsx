import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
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

export const S06: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const items = [
    {
      tag: "USER PROMPT",
      code: '"Summarize this PDF in 3 bullets"',
      desc: "Every question you send to an AI model is stored as a string.",
      color: C.blue,
    },
    {
      tag: "AI RESPONSE",
      code: '"1. Python handles text easily..."',
      desc: "Every answer the model sends back comes to your code as a string.",
      color: C.violet,
    },
    {
      tag: "LABELS & PATHS",
      code: '"notes/lesson_09.txt"',
      desc: "Names, messages, menus, and file paths are all text strings.",
      color: C.green,
    },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {items.map((it, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={420} pad={36} ring={it.color}>
              <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
                <Pill text={it.tag} color={it.color} solid size={22} />
                <div
                  style={{
                    background: "#0F172A",
                    color: "#7DD3FC",
                    fontFamily: MONO,
                    fontSize: 28,
                    fontWeight: 700,
                    padding: "24px 22px",
                    borderRadius: 16,
                    border: "1px solid #334155",
                  }}
                >
                  {it.code}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.ink, lineHeight: 1.38 }}>
                  {it.desc}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S07: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const chars = ["H", "e", "l", "l", "o"];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }}>
        <Reveal at={at(0)} dir="up">
          <Card w="100%" pad={40} ring={C.blue}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <Pill text="STRING = ORDERED ROW OF CHARACTERS" color={C.blue} solid size={24} />
              <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.blue }}>type("Hello") → str</div>
            </div>
            <div style={{ display: "flex", gap: 28, justifyContent: "center" }}>
              {chars.map((ch, i) => (
                <div
                  key={i}
                  style={{
                    width: 170,
                    height: 170,
                    borderRadius: 24,
                    background: "#0F172A",
                    border: `3px solid ${C.blue}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: "#FFFFFF" }}>{ch}</div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: "#7DD3FC" }}>pos {i}</div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="up">
          <Card w="100%" pad={28} bg={C.tintInfoBg} ring={C.cyan}>
            <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.ink, textAlign: "center" }}>
              Spaces, digits, symbols, and letters inside quotes are all characters in the string.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S08: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 28, justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 36 }}>
          <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
            <Card w="100%" pad={36} ring={C.blue} bg="#0F172A">
              <Pill text="DOUBLE QUOTES" color={C.blue} solid size={22} />
              <div style={{ fontFamily: MONO, fontSize: 48, fontWeight: 800, color: "#E2E8F0", marginTop: 28 }}>
                print(<span style={{ color: "#7DD3FC" }}>"Hello"</span>)
              </div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 700, color: "#4ADE80", marginTop: 22 }}>
                Output → Hello
              </div>
            </Card>
          </Reveal>
          <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
            <Card w="100%" pad={36} ring={C.violet} bg="#0F172A">
              <Pill text="SINGLE QUOTES" color={C.violet} solid size={22} />
              <div style={{ fontFamily: MONO, fontSize: 48, fontWeight: 800, color: "#E2E8F0", marginTop: 28 }}>
                print(<span style={{ color: "#C4B5FD" }}>'Hello'</span>)
              </div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 700, color: "#4ADE80", marginTop: 22 }}>
                Output → Hello
              </div>
            </Card>
          </Reveal>
        </div>
        <Reveal at={at(2)} dir="up">
          <Card w="100%" pad={26} bg={C.tintOkBg} ring={C.green}>
            <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.ink, textAlign: "center" }}>
              Both create the exact same string. Always match the opening and closing quote!
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S09: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const lines = [
    'print("Hello")',
    "print('Hello')",
    'print("")',
    'print("Python")',
  ];
  const outputs = ["Hello", "Hello", "(blank line)", "Python"];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "stretch" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h="100%" pad={36} ring={C.blue} bg="#0F172A">
            <Pill text="strings_intro.py" color={C.blue} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 32 }}>
              {lines.map((ln, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <span style={{ fontFamily: MONO, fontSize: 28, color: "#64748B", width: 34 }}>{i + 1}</span>
                  <span style={{ fontFamily: MONO, fontSize: 38, fontWeight: 700, color: "#F8FAFC" }}>{ln}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h="100%" pad={36} ring={C.green} bg="#0F172A">
            <Pill text="TERMINAL OUTPUT" color={C.green} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 32 }}>
              {outputs.map((out, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: MONO,
                    fontSize: 38,
                    fontWeight: 700,
                    color: i === 2 ? "#94A3B8" : "#4ADE80",
                  }}
                >
                  {out}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S10: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const rows = [
    { code: 'print("Hello")', out: "Hello", note: "Quotes wrap the text; they are not printed" },
    { code: "print('Hello')", out: "Hello", note: "Single quotes work identically" },
    { code: 'print("")', out: "(blank line)", note: "Empty string has 0 characters, prints an empty line" },
    { code: 'print("Python")', out: "Python", note: "Prints Python on the fourth line" },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
        {rows.map((r, i) => (
          <Reveal key={i} at={at(Math.min(i, 2))} dir="up">
            <Card w="100%" pad={22} ring={C.cyan}>
              <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                <div
                  style={{
                    width: 470,
                    background: "#0F172A",
                    color: "#7DD3FC",
                    fontFamily: MONO,
                    fontSize: 28,
                    fontWeight: 700,
                    padding: "14px 20px",
                    borderRadius: 14,
                  }}
                >
                  {r.code}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.green, width: 250 }}>
                  → {r.out}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.ink, flex: 1 }}>
                  {r.note}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S11: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={420} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text='EMPTY STRING: ""' color={C.blue} solid size={24} />
            <div style={{ fontFamily: MONO, fontSize: 92, fontWeight: 900, color: "#7DD3FC", marginTop: 32 }}>""</div>
            <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 700, color: "#F8FAFC", marginTop: 20 }}>
              0 characters inside. Valid string, completely empty.
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={420} pad={38} ring={C.amber} bg="#0F172A">
            <Pill text='ONE SPACE: " "' color={C.amber} solid size={24} />
            <div style={{ fontFamily: MONO, fontSize: 92, fontWeight: 900, color: "#FCD34D", marginTop: 32 }}>" "</div>
            <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 700, color: "#F8FAFC", marginTop: 20 }}>
              1 space character inside! Not empty — a space counts as 1 character.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S12: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 28, justifyContent: "center" }}>
        <Reveal at={at(0)} dir="up">
          <Card w="100%" pad={34} ring={C.blue} bg="#0F172A">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text="RULE 1: APOSTROPHE INSIDE" color={C.blue} solid size={22} />
                <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 800, color: "#F8FAFC", marginTop: 18 }}>
                  print(<span style={{ color: "#7DD3FC" }}>"It's sunny"</span>)
                </div>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#4ADE80", maxWidth: 640 }}>
                Use double quotes outside so Python knows the single ' inside is just text.
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="up">
          <Card w="100%" pad={34} ring={C.violet} bg="#0F172A">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text="RULE 2: SPEECH QUOTES INSIDE" color={C.violet} solid size={22} />
                <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 800, color: "#F8FAFC", marginTop: 18 }}>
                  print(<span style={{ color: "#C4B5FD" }}>'She said "hello"'</span>)
                </div>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#4ADE80", maxWidth: 640 }}>
                Use single quotes outside so double " inside can sit safely as text.
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S13: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const code = [
    'print("It\'s sunny")',
    'print(\'She said "hello"\')',
    'print("She said \\"hello\\"")',
  ];
  const out = ["It's sunny", 'She said "hello"', 'She said "hello"'];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36 }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.25 }}>
          <Card w="100%" h="100%" pad={36} ring={C.violet} bg="#0F172A">
            <Pill text="quotes_inside.py" color={C.violet} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 40 }}>
              {code.map((ln, i) => (
                <div key={i} style={{ display: "flex", gap: 18, alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 28, color: "#64748B", width: 32 }}>{i + 1}</span>
                  <span style={{ fontFamily: MONO, fontSize: 36, fontWeight: 700, color: "#F8FAFC" }}>{ln}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h="100%" pad={36} ring={C.green} bg="#0F172A">
            <Pill text="OUTPUT" color={C.green} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 40 }}>
              {out.map((ln, i) => (
                <div key={i} style={{ fontFamily: MONO, fontSize: 36, fontWeight: 700, color: "#4ADE80" }}>
                  {ln}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S14: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;
export const S15: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const S16: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const cards = [
    { tag: "STRINGS", text: 'Text in Python is type str — wrapped in "..." or \'...\'', color: C.blue },
    { tag: "EMPTY", text: '"" has 0 characters; " " has 1 space character', color: C.cyan },
    { tag: "INNER QUOTES", text: "Use the opposite outer quote, or escape with \\", color: C.green },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {cards.map((c, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={380} pad={38} ring={c.color}>
              <Pill text={c.tag} color={c.color} solid size={22} />
              <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.ink, marginTop: 34, lineHeight: 1.4 }}>
                {c.text}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_MAP: Record<string, React.FC<V9Props>> = {
  s06: S06,
  s07: S07,
  s08: S08,
  s09: S09,
  s10: S10,
  s11: S11,
  s12: S12,
  s13: S13,
  s14: S14,
  s15: S15,
  s16: S16,
};
