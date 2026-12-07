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
  V7Props,
  sceneMeta,
} from "../ui";

/** S06: Why: one place at a time */
const S06: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="CURRENT FOLDER · Terminal ఒకేసారి ఒకే చోట ఉంటుంది"
    cards={[
      { icon: "📍", color: C.cyan, sub: "Terminal ఎప్పుడూ మీ computer లోని ఒక folder లో నిలబడుతుంది." },
      { icon: "📂", color: C.blue, sub: "ఆ folder నే మనం 'current folder' అంటాం." },
      { icon: "⚡", color: C.green, sub: "మీరు ఇచ్చే ప్రతి command ఆ folder లోపలి నుండే పనిచేస్తుంది." },
    ]}
  />
);

/** S07: A picture: rooms in a house */
const S07: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rooms = [
    { name: "Living Room", icon: "🛋️", you: false, col: C.sub },
    { name: "Study Room (You are here!)", icon: "📚", you: true, col: C.cyan },
    { name: "Kitchen", icon: "🍳", you: false, col: C.sub },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.cyan, C.blue, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="up">
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={20} />
                  <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="scale" style={{ flex: 1, display: "flex" }}>
          <Card ring={C.cyan} pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="HOUSE FLOORPLAN ANALOGY" color={C.cyan} solid size={22} icon="🏠" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr 1fr", gap: 22, marginTop: 14 }}>
              {rooms.map((r) => (
                <div
                  key={r.name}
                  style={{
                    borderRadius: 20,
                    padding: "24px 20px",
                    background: r.you ? C.tintInfoBg : C.surface,
                    border: `2.5px solid ${r.you ? C.cyan : C.border}`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 54 }}>{r.icon}</div>
                  <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 900, color: r.you ? C.cyan : C.sub, marginTop: 10 }}>
                    {r.name}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              ఒకేసారి ఒక room లోనే ఉండగలం — terminal కూడా ఒకేసారి ఒకే folder లో ఉంటుంది!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S08: The prompt shows where you are */
const S08: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const prompts = [
    { os: "Windows PowerShell", line: "PS C:\\Users\\you\\Documents>", col: C.blue },
    { os: "macOS Terminal", line: "you@Mac Documents %", col: C.violet },
    { os: "Linux bash", line: "you@pc:~/Documents$", col: C.green },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.cyan, C.blue, C.violet][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="right" style={{ flex: 1.15, display: "flex" }}>
          <Card ring={C.cyan} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="SAME IDEA · DIFFERENT LOOKS" color={C.cyan} solid size={22} />
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {prompts.map((p) => (
                <div key={p.os} style={{ background: "#0B1220", border: "1.5px solid #334155", borderRadius: 14, padding: "16px 20px" }}>
                  <div style={{ fontFamily: FONT, fontSize: 19, fontWeight: 800, color: "#94A3B8", marginBottom: 6 }}>{p.os}</div>
                  <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 700, color: "#34D399" }}>{p.line}</div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: "#CBD5E1" }}>
              ప్రతి OS లో prompt చివర మీ current folder పేరు కనిపిస్తుంది.
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S10: Recap: the current folder */
const S10: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.cyan} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · CURRENT FOLDER" color={C.cyan} solid size={26} icon="📍" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="1 Room at a time = 1 Folder" color={C.cyan} solid size={24} />
              <Pill text="Prompt shows where you are" color={C.blue} solid size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES: Record<number, React.FC<V7Props>> = {
  6: S06,
  7: S07,
  8: S08,
  9: TryItSceneView,
  10: S10,
};
