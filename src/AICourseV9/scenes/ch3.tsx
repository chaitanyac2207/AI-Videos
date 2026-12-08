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

export const S17: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.amber}>
            <Pill text="THE PROBLEM" color={C.amber} solid size={22} />
            <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.ink, marginTop: 32, lineHeight: 1.4 }}>
              How do you put a new line, a tab gap, or a literal backslash inside one string?
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.violet} bg="#0F172A">
            <Pill text="THE ESCAPE KEY: \\" color={C.violet} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: "#C4B5FD", marginTop: 32 }}>
              \n &nbsp; \t &nbsp; \\ &nbsp; \"
            </div>
            <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#E2E8F0", marginTop: 26 }}>
              Backslash tells Python: treat the next character as a special command!
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S18: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h={380} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text="CODE WITH \\n" color={C.blue} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 800, color: "#F8FAFC", marginTop: 48 }}>
              print("Line one<span style={{ color: "#38BDF8", background: "#1E293B", padding: "2px 8px", borderRadius: 8 }}>\n</span>Line two")
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.9 }}>
          <Card w="100%" h={380} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="OUTPUT (2 LINES)" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 800, color: "#4ADE80", marginTop: 42, lineHeight: 1.55 }}>
              Line one
              <br />
              Line two
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S19: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.15 }}>
          <Card w="100%" h={380} pad={38} ring={C.cyan} bg="#0F172A">
            <Pill text="CODE WITH \\t" color={C.cyan} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 800, color: "#F8FAFC", marginTop: 48 }}>
              print("Name:<span style={{ color: "#38BDF8", background: "#1E293B", padding: "2px 8px", borderRadius: 8 }}>\t</span>Asha")
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 0.95 }}>
          <Card w="100%" h={380} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="OUTPUT (TAB GAP)" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 800, color: "#4ADE80", marginTop: 48 }}>
              Name: &nbsp;&nbsp;&nbsp; Asha
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S20: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={380} pad={38} ring={C.violet} bg="#0F172A">
            <Pill text='ESCAPED DOUBLE: \"' color={C.violet} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#F8FAFC", marginTop: 34 }}>
              print("He said <span style={{ color: "#C4B5FD" }}>\"</span>Hi<span style={{ color: "#C4B5FD" }}>\"</span>")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 700, color: "#4ADE80", marginTop: 28 }}>
              → He said "Hi"
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={380} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text="ESCAPED SINGLE: \\'" color={C.blue} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#F8FAFC", marginTop: 34 }}>
              print('It<span style={{ color: "#7DD3FC" }}>\'</span>s ready')
            </div>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 700, color: "#4ADE80", marginTop: 28 }}>
              → It's ready
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S21: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={390} pad={38} ring={C.blue} bg="#0F172A">
            <Pill text="TWO BACKSLASHES IN CODE" color={C.blue} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: "#7DD3FC", marginTop: 42 }}>
              print("A<span style={{ color: "#FCD34D" }}>\\</span>B")
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 26 }}>
              First \ escapes the second \
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={390} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="ONE BACKSLASH IN OUTPUT" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 72, fontWeight: 900, color: "#4ADE80", marginTop: 38 }}>
              A\B
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 26 }}>
              Only 1 literal backslash appears on screen
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S22: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const code = [
    'print("Line one\\nLine two")',
    'print("Col1\\tCol2")',
    'print("Path: C:\\\\ai\\\\app.py")',
    'print("He said \\"Hi\\"")',
  ];
  const out = [
    "Line one",
    "Line two",
    "Col1    Col2",
    "Path: C:\\ai\\app.py",
    'He said "Hi"',
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36 }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1.2 }}>
          <Card w="100%" h="100%" pad={36} ring={C.blue} bg="#0F172A">
            <Pill text="escapes.py" color={C.blue} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 30 }}>
              {code.map((ln, i) => (
                <div key={i} style={{ display: "flex", gap: 18, alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 26, color: "#64748B", width: 28 }}>{i + 1}</span>
                  <span style={{ fontFamily: MONO, fontSize: 33, fontWeight: 700, color: "#F8FAFC" }}>{ln}</span>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h="100%" pad={36} ring={C.green} bg="#0F172A">
            <Pill text="TERMINAL OUTPUT" color={C.green} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 30 }}>
              {out.map((ln, i) => (
                <div key={i} style={{ fontFamily: MONO, fontSize: 33, fontWeight: 700, color: "#4ADE80" }}>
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

export const S23: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const steps = [
    { token: '"Line one"', action: "Print text on Row 1", state: "Row 1: Line one" },
    { token: "\\n", action: "Control code → jump to Row 2", state: "Cursor moves to start of Row 2" },
    { token: '"Line two"', action: "Print text on Row 2", state: "Row 2: Line two" },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 22, justifyContent: "center" }}>
        <Reveal at={at(0)} dir="up">
          <Card w="100%" pad={20} bg="#0F172A" ring={C.violet}>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 800, color: "#7DD3FC", textAlign: "center" }}>
              TRACE: print("Line one\nLine two")
            </div>
          </Card>
        </Reveal>
        {steps.map((st, i) => (
          <Reveal key={i} at={at(Math.min(i, 2))} dir="up">
            <Card w="100%" pad={22} ring={i === 1 ? C.amber : C.cyan}>
              <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                <div
                  style={{
                    width: 280,
                    background: "#0F172A",
                    color: i === 1 ? "#FCD34D" : "#7DD3FC",
                    fontFamily: MONO,
                    fontSize: 32,
                    fontWeight: 800,
                    padding: "12px 18px",
                    borderRadius: 12,
                    textAlign: "center",
                  }}
                >
                  {st.token}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.ink, flex: 1 }}>
                  {st.action}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green, width: 470 }}>
                  {st.state}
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

export const S24: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const rows = [
    { esc: "\\n", out: "Splits into 2 lines", color: C.blue },
    { esc: "\\t", out: "Inserts horizontal tab gap", color: C.cyan },
    { esc: "\\\\", out: "Prints 1 literal backslash", color: C.violet },
    { esc: '\\"', out: "Prints quote without ending string", color: C.green },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "center" }}>
        {rows.map((r, i) => (
          <Reveal key={i} at={at(Math.min(i, 2))} dir="up">
            <Card w="100%" h={235} pad={30} ring={r.color}>
              <div style={{ display: "flex", alignItems: "center", gap: 28, height: "100%" }}>
                <div
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 22,
                    background: "#0F172A",
                    color: "#7DD3FC",
                    fontFamily: MONO,
                    fontSize: 50,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {r.esc}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.ink, flex: 1 }}>
                  {r.out}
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

export const S25: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.rose} bg="#0F172A">
            <Pill text="WINDOWS PATH TRAP" color={C.rose} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: "#FCA5A5", marginTop: 38 }}>
              print("C:<span style={{ background: "#7F1D1D", padding: "2px 8px", borderRadius: 8 }}>\n</span>ew")
            </div>
            <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 700, color: "#E2E8F0", marginTop: 28 }}>
              Python sees \n inside \new and turns it into a newline!
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.amber} bg="#0F172A">
            <Pill text="BROKEN OUTPUT" color={C.amber} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 54, fontWeight: 900, color: "#FCD34D", marginTop: 40, lineHeight: 1.45 }}>
              C:
              <br />
              ew
            </div>
            <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "#CBD5E1", marginTop: 24 }}>
              No crash — silent wrong output!
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S26: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={at(0)} dir="left" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.green} bg="#0F172A">
            <Pill text="FIX A: DOUBLE BACKSLASH" color={C.green} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: "#F8FAFC", marginTop: 38 }}>
              print("C:<span style={{ color: "#4ADE80" }}>\\</span>new")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#4ADE80", marginTop: 30 }}>
              → C:\new
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="right" style={{ flex: 1 }}>
          <Card w="100%" h={400} pad={38} ring={C.cyan} bg="#0F172A">
            <Pill text='FIX B: RAW STRING r"..."' color={C.cyan} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: "#F8FAFC", marginTop: 38 }}>
              print(<span style={{ color: "#38BDF8" }}>r</span>"C:\new")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#4ADE80", marginTop: 30 }}>
              → C:\new (no escapes!)
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S27: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", flexDirection: "column", gap: 26, justifyContent: "center" }}>
        <Reveal at={at(0)} dir="up">
          <Card w="100%" pad={32} ring={C.rose} bg="#0F172A">
            <Pill text="MISTAKE TRAP 2: C:\Users" color={C.rose} solid size={22} />
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: "#FCA5A5", marginTop: 18 }}>
              print("C:\Users")
            </div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: "#F87171", marginTop: 14 }}>
              SyntaxError: (unicode error) 'unicodeescape' codec can't decode bytes...
            </div>
          </Card>
        </Reveal>
        <Reveal at={at(1)} dir="up">
          <Card w="100%" pad={28} ring={C.green} bg="#0F172A">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 800, color: "#4ADE80" }}>
                FIX: print(r"C:\Users") &nbsp;or&nbsp; print("C:\\Users")
              </div>
              <Pill text="USE r'...' FOR WINDOWS PATHS" color={C.green} solid size={20} />
            </div>
          </Card>
        </Reveal>
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S28: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;
export const S29: React.FC<V9Props> = (p) => <TryItSceneView {...p} />;

export const S30: React.FC<V9Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt } = sceneMeta(idx, dur, speechFrames);
  const at = (i: number) => L[Math.min(i, L.length - 1)] ?? 0;
  const cards = [
    { tag: "\\n", text: "Starts a new line inside a single string", color: C.blue },
    { tag: "\\t", text: "Inserts a clean horizontal tab gap", color: C.cyan },
    { tag: "\\\\ & r\"\"", text: "Double \\ or raw r\"...\" keeps Windows paths safe", color: C.green },
  ];
  return (
    <>
      <StageHeading no={`SCENE ${s.sceneNo}`} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ ...boxPos, display: "flex", gap: 36, alignItems: "center" }}>
        {cards.map((c, i) => (
          <Reveal key={i} at={at(i)} dir="up" style={{ flex: 1 }}>
            <Card w="100%" h={380} pad={38} ring={c.color}>
              <Pill text={c.tag} color={c.color} solid size={24} />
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

export const CH3_MAP: Record<string, React.FC<V9Props>> = {
  s17: S17,
  s18: S18,
  s19: S19,
  s20: S20,
  s21: S21,
  s22: S22,
  s23: S23,
  s24: S24,
  s25: S25,
  s26: S26,
  s27: S27,
  s28: S28,
  s29: S29,
  s30: S30,
};
