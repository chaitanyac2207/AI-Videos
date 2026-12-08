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

export const S39: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h={400} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text='DEFAULT vs sep="-"' color={C.blue} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: "#94A3B8", marginTop: 34 }}>
              print("A", "B", "C") → A B C
            </div>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: "#7DD3FC", marginTop: 28 }}>
              print("A", "B", "C", <span style={{ color: "#FCD34D" }}>sep="-"</span>)
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.9 }}>
          <Card w="100%" h={400} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="OUTPUT" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: "#4ADE80", marginTop: 42 }}>
              A-B-C
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 24 }}>
              sep chooses what goes between items.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S40: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h={400} pad={38} ring={C.violet} bg="#0F172A">
            <Pill text='end="..."' color={C.violet} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: "#F8FAFC", marginTop: 38, lineHeight: 1.65 }}>
              print("Loading", <span style={{ color: "#C4B5FD" }}>end="..."</span>)
              <br />
              print("done")
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.9 }}>
          <Card w="100%" h={400} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="SAME LINE OUTPUT" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: "#4ADE80", marginTop: 44 }}>
              Loading...done
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 24 }}>
              end replaces the default newline at the end.
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S41: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const code = [
    'print("A", "B", "C", sep="-")',
    'print("Loading", end="...")',
    'print("done")',
  ];
  const out = [
    "A-B-C",
    "Loading...done",
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36 }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.25 }}>
          <Card w="100%" h="100%" pad={36} ring={C.cyan} bg="#0F172A">
            <Pill text="sep_end.py" color={C.cyan} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 34 }}>
              {code.map((ln, i) => (
                <div key={i} style={{ display: "flex", gap: 18, alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 26, color: "#64748B", width: 28 }}>{i + 1}</span>
                  <span style={{ fontFamily: MONO, fontSize: 33, fontWeight: 700, color: "#F8FAFC" }}>{ln}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.95 }}>
          <Card w="100%" h="100%" pad={36} ring={C.green} bg="#0F172A">
            <Pill text="TERMINAL OUTPUT" color={C.green} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 36 }}>
              {out.map((ln, i) => (
                <div key={i} style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, color: "#4ADE80" }}>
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

export const S42: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const S43: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const cards = [
    { tag: 'sep="..."', text: "Controls what Python prints BETWEEN comma items (default: space)", color: C.blue },
    { tag: 'end="..."', text: "Controls what Python prints AT THE END of print (default: \\n)", color: C.violet },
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

export const CH5_MAP: Record<string, React.FC<V9Props>> = {
  s39: S39,
  s40: S40,
  s41: S41,
  s42: S42,
  s43: S43,
};
