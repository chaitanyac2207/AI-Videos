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
  TryItSceneView,
  V8Props,
  sceneMeta,
} from "../ui";

/** S13: What does print do? */
const S13: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="print() FUNCTION · Screen పై Output చూపిస్తుంది"
    cards={[
      { icon: "🖥️", color: C.violet, sub: "మీరు ఇచ్చిన text ని screen మీద చూపిస్తుంది." },
      { icon: "📤", color: C.blue, sub: "Video 1 లో నేర్చుకున్నట్టు — చూపించడం అంటే output." },
      { icon: "🧰", color: C.green, sub: "print అనేది ఒక function (పేరు ఉన్న built-in tool)." },
    ]}
  />
);

/** S14: The shape of a print line — Anatomy */
const S14: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg="#0F172A" pad={36} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 58, fontWeight: 900, letterSpacing: 1 }}>
              <span style={{ color: "#FBBF24" }}>print</span>
              <span style={{ color: "#38BDF8" }}>(</span>
              <span style={{ color: "#34D399" }}>"Hello, world!"</span>
              <span style={{ color: "#38BDF8" }}>)</span>
            </div>
          </Card>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 26, flex: 1 }}>
          {[
            { icon: "🔤", col: C.amber, te: "అన్నీ small letters లో print" },
            { icon: "()", col: C.cyan, te: "వెంటనే round brackets" },
            { icon: "💬", col: C.green, te: "Quotation marks మధ్యలో text" },
          ].map((it, k) => {
            const cur = active === k;
            return (
              <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : it.col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : it.col} solid={cur} size={20} />
                    <span style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: it.col }}>{it.icon}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[k].show}</div>
                  <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: it.col }}>{it.te}</div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S15: Type your first line */
const S15: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const stages = ['print', 'print()', 'print("Hello, world!")'];
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="CODE · hello.py" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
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
          <Card ring={C.violet} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="hello.py" color={C.violet} solid size={22} icon="🐍" />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 32, fontFamily: MONO, fontSize: 36, fontWeight: 900, color: "#34D399" }}>
              {stages[active]}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              ప్రతి step కి ఒక్కో భాగం జతచేస్తూ పూర్తి line రాయండి — Ctrl+S తో save చేయండి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S16: Python is exact */
const S16: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="PYTHON IS EXACT · అక్షరం పొల్లుపోకూడదు"
    cards={[
      { icon: "✍️", color: C.violet, sub: "Spelling exact గా ఉండాలి: print (prnt కాదు)." },
      { icon: "🔠", color: C.rose, sub: "print ≠ Print (capital letters విషయంలో Python కచ్చితం)." },
      { icon: "👯", color: C.green, sub: "Quotes మరియు brackets ఎప్పుడూ జంటగా (pairs లో) ఉండాలి." },
    ]}
  />
);

/** S17: A file with three lines — my_first_program.py */
const S17: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const lines = [
    'print("Hello, my name is Asha.")',
    'print("I am learning Python.")',
    'print("This is my first program.")',
  ];
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="CODE · my_first_program.py" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={22} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="right" style={{ flex: 1.05, display: "flex" }}>
          <Card ring={C.violet} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="my_first_program.py" color={C.violet} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 24, fontFamily: MONO, fontSize: 25, lineHeight: 1.85 }}>
              {lines.slice(0, active + 1).map((ln, i) => (
                <div key={i} style={{ color: i === active ? "#34D399" : "#38BDF8" }}>
                  <span style={{ color: "#64748B", marginRight: 14 }}>{i + 1}</span>
                  {ln}
                </div>
              ))}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              ప్రతి line ఒకొక్కటిగా పై నుండి కిందికి run అవుతుంది!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S18: Other ways to print */
const S18: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="SINGLE VS DOUBLE QUOTES · రెండు వైపులా ఒకే రకం"
    cards={[
      { icon: "✨", color: C.violet, sub: "print('Hello from single quotes') కూడా పనిచేస్తుంది." },
      { icon: "👯", color: C.amber, sub: "రెండు వైపులా ఒకే రకమైన quote వాడాలి (\"...' కాదు)." },
      { icon: "✅", color: C.green, sub: "ఈ course లో మనం double quotes (\") వాడతాం." },
    ]}
  />
);

/** S19: An empty print line */
const S19: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="CODE · blank_line.py" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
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
          <Card ring={C.violet} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="CODE ➔ REAL OUTPUT" color={C.cyan} solid size={21} />
            <div style={{ background: "#0B1220", borderRadius: 14, padding: 18, fontFamily: MONO, fontSize: 24, color: "#E2E8F0", lineHeight: 1.65 }}>
              <div>print("Line one")</div>
              <div style={{ color: "#FBBF24" }}>print()</div>
              <div>print("Line three")</div>
            </div>
            <div style={{ background: "#0B1220", border: "1.5px solid #34D399", borderRadius: 14, padding: 18, fontFamily: MONO, fontSize: 24, color: "#34D399", lineHeight: 1.65 }}>
              <div>Line one</div>
              <div style={{ color: "#64748B" }}>&nbsp;(blank line)</div>
              <div>Line three</div>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S22: Recap: print */
const S22: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg={C.tintVioletBg} pad={52}>
            <Pill text="KEY TAKEAWAY · print()" color={C.violet} solid size={26} icon="🖨️" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Exact spelling & small p" color={C.violet} solid size={23} />
              <Pill text="Brackets & quotes in pairs" color={C.blue} solid size={23} />
              <Pill text="print() = blank line" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES: Record<number, React.FC<V8Props>> = {
  13: S13,
  14: S14,
  15: S15,
  16: S16,
  17: S17,
  18: S18,
  19: S19,
  20: TryItSceneView,
  21: TryItSceneView,
  22: S22,
};
