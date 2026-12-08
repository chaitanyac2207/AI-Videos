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

export const S31: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.violet} bg="#0F172A">
            <Pill text='TRIPLE QUOTES: """..."""' color={C.violet} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#C4B5FD", marginTop: 32, lineHeight: 1.55 }}>
              msg = """Line one
              <br />
              Line two
              <br />
              Line three"""
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.blue}>
            <Pill text="WHY USE TRIPLE QUOTES?" color={C.blue} solid size={22} />
            <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.ink, marginTop: 32, lineHeight: 1.45 }}>
              Multi-line text (like AI prompts or menus) keeps real line breaks directly in your code — no \n needed!
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S32: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const code = [
    'print("""Welcome to AI',
    "Step 1: Learn Python",
    'Step 2: Build apps""")',
  ];
  const out = ["Welcome to AI", "Step 1: Learn Python", "Step 2: Build apps"];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36 }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.15 }}>
          <Card w="100%" h="100%" pad={36} ring={C.violet} bg="#0F172A">
            <Pill text="triple_quotes.py" color={C.violet} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 38 }}>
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
            <Pill text="TERMINAL OUTPUT" color={C.green} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 38 }}>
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

export const S33: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.15 }}>
          <Card w="100%" h={390} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text="COMMA IN print(...)" color={C.blue} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 800, color: "#F8FAFC", marginTop: 42 }}>
              print("Name:", <span style={{ color: "#38BDF8" }}>,</span> "Asha")
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 26 }}>
              Pass multiple items separated by commas.
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.95 }}>
          <Card w="100%" h={390} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="AUTO SPACE ADDED" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 48, fontWeight: 900, color: "#4ADE80", marginTop: 42 }}>
              Name: Asha
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 26 }}>
              Python puts 1 space between items by default.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S34: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const code = [
    'print("Topic:", "Strings")',
    'print("Lesson", 9, "of", 10)',
    'print("A", "B", "C")',
  ];
  const out = ["Topic: Strings", "Lesson 9 of 10", "A B C"];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36 }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h="100%" pad={36} ring={C.blue} bg="#0F172A">
            <Pill text="commas.py" color={C.blue} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 38 }}>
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
            <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 38 }}>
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

export const S35: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.amber} bg="#0F172A">
            <Pill text="COMMA INSIDE QUOTES" color={C.amber} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 800, color: "#FCD34D", marginTop: 34 }}>
              print("Hello, world")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#4ADE80", marginTop: 28 }}>
              → Hello, world
            </div>
            <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 700, color: "#CBD5E1", marginTop: 18 }}>
              1 string: comma is part of the text.
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.cyan} bg="#0F172A">
            <Pill text="COMMA OUTSIDE QUOTES" color={C.cyan} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 800, color: "#7DD3FC", marginTop: 34 }}>
              print("Hello", "world")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#4ADE80", marginTop: 28 }}>
              → Hello world
            </div>
            <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 700, color: "#CBD5E1", marginTop: 18 }}>
              2 strings: comma separates arguments with a space.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S36: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;
export const S37: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const S38: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const cards = [
    { tag: '"""..."""', text: "Triple quotes keep multi-line text clean without \\n", color: C.violet },
    { tag: "COMMAS", text: "Comma outside quotes joins items with 1 automatic space", color: C.blue },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {cards.map((c, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={380} pad={40} ring={c.color}>
              <Pill text={c.tag} color={c.color} solid size={24} />
              <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.ink, marginTop: 36, lineHeight: 1.4 }}>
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

export const CH4_MAP: Record<string, React.FC<V9Props>> = {
  s31: S31,
  s32: S32,
  s33: S33,
  s34: S34,
  s35: S35,
  s36: S36,
  s37: S37,
  s38: S38,
};
