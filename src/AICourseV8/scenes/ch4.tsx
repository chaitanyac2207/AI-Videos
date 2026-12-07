import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V8Props,
  sceneMeta,
} from "../ui";

/** S23: Run way 1: the button */
const S23: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="RUN WAY 1 · Run Python File Button"
    nodes={[
      { icon: "▶️", color: C.blue, sub: "Editor top right లో Run Python File నొక్కండి." },
      { icon: "💻", color: C.cyan, sub: "కింద భాగంలో terminal తనంతట తానుగా open అవుతుంది." },
      { icon: "📤", color: C.green, sub: "మీ program యొక్క output అక్కడ కనిపిస్తుంది." },
    ]}
  />
);

/** S24: Run way 2: the terminal */
const S24: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.violet, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="TERMINAL COMMANDS BY OS" color={C.blue} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 26, fontFamily: MONO, fontSize: 26, lineHeight: 1.75 }}>
              <div style={{ color: "#94A3B8" }}># Windows:</div>
              <div style={{ color: "#38BDF8" }}>&gt; python hello.py</div>
              <div style={{ color: "#94A3B8", marginTop: 14 }}># macOS &amp; Linux:</div>
              <div style={{ color: "#34D399" }}>$ python3 hello.py</div>
              <div style={{ color: "#FBBF24", marginTop: 14 }}>Hello, world!</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              ముందుగా <span style={{ fontFamily: MONO, color: "#38BDF8" }}>pwd</span> కొట్టి సరైన folder లో ఉన్నారో చూడండి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S25: Two Pythons on Windows? */
const S25: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WINDOWS · 3.14 ని ఎంచుకోవడానికి py -V:3.14"
    cards={[
      { icon: "🐍", color: C.blue, sub: "ఒకటి కంటే ఎక్కువ Python versions ఉంటే కావల్సినది ఎంచుకోండి." },
      { icon: "⌨️", color: C.amber, sub: "py -V:3.14 hello.py అని type చేసి run చేయండి." },
      { icon: "📘", color: C.green, sub: "Video 5 లో మనం py -V:3.14 ఎందుకో నేర్చుకున్నాం." },
    ]}
  />
);

/** S26: Read the output */
const S26: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="READ THE OUTPUT · Quotation Marks కనిపించవు"
    cards={[
      { icon: "✨", color: C.green, sub: "Screen పై Hello, world! అని కనిపిస్తుంది." },
      { icon: "🙈", color: C.amber, sub: "మీరు రాసిన quotation marks (\"...\") బయట కనిపించవు." },
      { icon: "📤", color: C.blue, sub: "ఆ కనిపించే ఫలితాన్నే program యొక్క output అంటారు." },
    ]}
  />
);

/** S27: Line by line — Trace Table for my_first_program.py */
const S27: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rows = [
    { step: "1", line: "1", does: "shows the text between quotes", out: "Hello, my name is Asha." },
    { step: "2", line: "2", does: "shows the next text", out: "I am learning Python." },
    { step: "3", line: "3", does: "shows the last text", out: "This is my first program." },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="TRACE TABLE · my_first_program.py" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.cyan, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="up">
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={22}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={19} />
                  <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="up" style={{ flex: 1, display: "flex" }}>
          <Card ring={C.blue} pad={26} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="TRACE TABLE · LINE BY LINE EXECUTION" color={C.blue} solid size={21} icon="📊" />
            <div style={{ border: `2px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "90px 90px 1.2fr 1.2fr", background: C.tintInfoBg, padding: "12px 18px", fontFamily: FONT, fontSize: 21, fontWeight: 900, color: C.tintInfoInk }}>
                <div>Step</div>
                <div>Line</div>
                <div>What Python does</div>
                <div>Output</div>
              </div>
              {rows.map((r, i) => (
                <div
                  key={r.step}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "90px 90px 1.2fr 1.2fr",
                    padding: "14px 18px",
                    borderTop: `1.5px solid ${C.border}`,
                    background: active === i ? C.hlBg : i % 2 === 0 ? "#FFFFFF" : C.surface,
                    fontFamily: FONT,
                    fontSize: 22,
                    fontWeight: 800,
                    color: C.ink,
                  }}
                >
                  <div style={{ color: C.blue }}>{r.step}</div>
                  <div>{r.line}</div>
                  <div>{r.does}</div>
                  <div style={{ fontFamily: MONO, color: C.green }}>{r.out}</div>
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

/** S28: Order matters — order_demo.py vs order_reversed.py */
const S28: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        <Reveal at={L[1]} dir="left" style={{ display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={32} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="order_demo.py" color={C.blue} solid size={22} />
            <div style={{ background: "#0B1220", borderRadius: 16, padding: 22, fontFamily: MONO, fontSize: 27, color: "#E2E8F0", lineHeight: 1.7 }}>
              <div>print("First")</div>
              <div>print("Second")</div>
            </div>
            <div style={{ background: "#0B1220", border: "1.5px solid #38BDF8", borderRadius: 16, padding: 20, fontFamily: MONO, fontSize: 26, color: "#38BDF8", lineHeight: 1.7 }}>
              <div>Output:</div>
              <div>First</div>
              <div>Second</div>
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[2]} dir="right" style={{ display: "flex" }}>
          <Card ring={C.amber} bg="#0F172A" pad={32} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="order_reversed.py (SWAPPED)" color={C.amber} solid size={22} />
            <div style={{ background: "#0B1220", borderRadius: 16, padding: 22, fontFamily: MONO, fontSize: 27, color: "#E2E8F0", lineHeight: 1.7 }}>
              <div>print("Second")</div>
              <div>print("First")</div>
            </div>
            <div style={{ background: "#0B1220", border: "1.5px solid #34D399", borderRadius: 16, padding: 20, fontFamily: MONO, fontSize: 26, color: "#34D399", lineHeight: 1.7 }}>
              <div>Output:</div>
              <div>Second</div>
              <div>First</div>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S31: Recap: run */
const S31: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.blue} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · RUN A FILE" color={C.blue} solid size={26} icon="▶️" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="1. Save (Ctrl+S)" color={C.blue} solid size={23} />
              <Pill text="2. Run Button or Terminal" color={C.green} solid size={23} />
              <Pill text="3. Lines run top to bottom" color={C.amber} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES: Record<number, React.FC<V8Props>> = {
  23: S23,
  24: S24,
  25: S25,
  26: S26,
  27: S27,
  28: S28,
  29: TryItSceneView,
  30: TryItSceneView,
  31: S31,
};
