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
  V6Props,
  sceneMeta,
} from "../ui";

/** S24: Choose the Light Modern theme */
const S24: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.blue, C.green][k];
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

        <Reveal at={L[1]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.amber} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="COLOR THEME PICKER" color={C.amber} solid size={22} icon="🎨" />
              <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>Ctrl+K then Ctrl+T</span>
            </div>

            <div style={{ background: C.surface, border: `2px solid ${C.border}`, borderRadius: 18, padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ padding: "12px 18px", borderRadius: 12, color: C.sub, fontFamily: FONT, fontSize: 24, fontWeight: 700 }}>
                Dark Modern (default)
              </div>
              <div style={{ padding: "14px 18px", borderRadius: 12, background: C.blue, color: "#FFFFFF", fontFamily: FONT, fontSize: 26, fontWeight: 900, display: "flex", justifyContent: "space-between" }}>
                <span>☀️ Light Modern</span>
                <span>✓ Selected</span>
              </div>
              <div style={{ padding: "12px 18px", borderRadius: 12, color: C.sub, fontFamily: FONT, fontSize: 24, fontWeight: 700 }}>
                Quiet Light
              </div>
            </div>

            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              Mac లో Control బదులు Command (Cmd+K, Cmd+T) వాడండి.
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S25: Why Light Modern? */
const S25: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="LIGHT MODERN THEME · మీ కళ్ళకు సులువుగా ఉండేది"
    cards={[
      { icon: "☀️", color: C.amber, sub: "ఈ course videos లో మనం Light Modern theme వాడతాం." },
      { icon: "🌙", color: C.violet, sub: "మీకు dark themes అలవాటైతే అవి కూడా పర్వాలేదు." },
      { icon: "👀", color: C.green, sub: "మీ కళ్ళకు ఏది సౌకర్యంగా ఉంటుందో దాన్నే ఎంచుకోండి." },
    ]}
  />
);

/** S26: Make the text bigger */
const S26: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 26, flex: 1 }}>
          {[
            { icon: "⌨️", col: C.blue, te: "Ctrl + , (Mac లో Cmd + ,) నొక్కండి" },
            { icon: "🔍", col: C.amber, te: "Search box లో font size అని వెతకండి" },
            { icon: "🔎", col: C.green, te: "16 నుండి 20 మధ్య size చదవడానికి బాగుంటుంది" },
          ].map((item, k) => {
            const cur = active === k;
            return (
              <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : item.col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={32} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : item.col} solid={cur} size={21} />
                    <span style={{ fontSize: 44 }}>{item.icon}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink }}>
                    {s.steps[k].show}
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: item.col, background: `${item.col}12`, padding: "12px 16px", borderRadius: 14 }}>
                    {item.te}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[2]} dir="up">
          <Card ring={C.amber} bg={C.tintWarnBg} pad={22} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.tintWarnInk }}>
              Settings ➔ Editor: Font Size = 18
            </span>
            <Pill text="Comfortable on most laptops (16–20)" color={C.amber} solid size={21} />
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S27: Zoom the whole window */
const S27: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="ZOOM WHOLE WINDOW · మొత్తం Screen చిన్నగా ఉంటే"
    nodes={[
      { icon: "🔍", color: C.amber, sub: "Buttons అన్నీ చిన్నగా అనిపిస్తే zoom చేయండి." },
      { icon: "🧭", color: C.blue, sub: "View ➔ Appearance ➔ Zoom In క్లిక్ చేయండి." },
      { icon: "↩️", color: C.green, sub: "అదే menu నుండి ఎప్పుడైనా Reset / Zoom Out చేయొచ్చు." },
    ]}
  />
);

/** S30: Recap: make it comfortable */
const S30: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.amber} bg={C.tintWarnBg} pad={52}>
            <Pill text="KEY TAKEAWAY · COMFORTABLE LOOK" color={C.amber} solid size={26} icon="🎨" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Ctrl+K Ctrl+T ➔ Light Modern" color={C.blue} solid size={23} />
              <Pill text="Ctrl+, ➔ Font Size (16–20)" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES: Record<number, React.FC<V6Props>> = {
  24: S24,
  25: S25,
  26: S26,
  27: S27,
  28: TryItSceneView,
  29: TryItSceneView,
  30: S30,
};
