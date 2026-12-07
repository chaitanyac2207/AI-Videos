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

/** S06: Why: code lives in a file */
const S06: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="PYTHON FILES · మీ Code .py File లో ఉంటుంది"
    cards={[
      { icon: "📄", color: C.cyan, sub: "మీరు రాసే code ఒక file లో భద్రంగా సేవ్ అవుతుంది." },
      { icon: "🐍", color: C.blue, sub: "ప్రతి Python file పేరు చివర .py అని ఉండాలి." },
      { icon: "📚", color: C.green, sub: "Video 1 లో మనం files & extensions గురించి చూశాం." },
    ]}
  />
);

/** S07: Make your folder */
const S07: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="CREATE VIDEO 8 FOLDER · video-08-first-program"
    nodes={[
      { icon: "💻", color: C.cyan, sub: "VS Code లోపల terminal ని open చేయండి." },
      { icon: "📁", color: C.blue, sub: "mkdir video-08-first-program కొట్టి folder చేయండి." },
      { icon: "📂", color: C.green, sub: "File ➔ Open Folder తో ఆ folder open చేయండి." },
    ]}
  />
);

/** S08: Create the file */
const S08: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.cyan, C.blue, C.green][k];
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
          <Card ring={C.cyan} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="VS CODE EXPLORER ➔ NEW FILE" color={C.cyan} solid size={21} />
            <div style={{ display: "flex", gap: 16, flex: 1, marginTop: 18 }}>
              <div style={{ width: 290, background: "#111827", border: "1.5px solid #334155", borderRadius: 14, padding: 16, fontFamily: FONT, fontSize: 22, color: "#E2E8F0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#38BDF8", fontWeight: 900, marginBottom: 12 }}>
                  <span>EXPLORER</span>
                  <span>📄+</span>
                </div>
                <div>📂 video-08-first-program</div>
                <div style={{ marginTop: 10, padding: "8px 12px", background: C.blue, borderRadius: 8, fontFamily: MONO, color: "#FFFFFF" }}>
                  🐍 hello.py
                </div>
              </div>
              <div style={{ flex: 1, background: "#0B1220", border: "1.5px solid #334155", borderRadius: 14, padding: 18, fontFamily: MONO, fontSize: 22, color: "#94A3B8" }}>
                <div>hello.py</div>
                <div style={{ marginTop: 22, color: "#34D399" }}>| (empty editor ready!)</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S09: Save your file */
const S09: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <Reveal at={L[1]} dir="left">
            <Card ring={C.amber} bg={C.tintWarnBg} pad={28} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text="UNSAVED TAB" color={C.amber} solid size={21} />
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 12 }}>hello.py  ●</div>
              </div>
              <span style={{ fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.tintWarnInk }}>Dot = Not saved yet!</span>
            </Card>
          </Reveal>
          <Reveal at={L[0]} dir="right">
            <Card ring={C.green} bg={C.tintOkBg} pad={28} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text="SAVED (Ctrl+S / Cmd+S)" color={C.green} solid size={21} />
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.tintOkInk, marginTop: 12 }}>hello.py  ✕</div>
              </div>
              <span style={{ fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.tintOkInk }}>Ready to run! ✓</span>
            </Card>
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, flex: 1 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.amber, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={26} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={20} />
                  <div style={{ fontFamily: FONT, fontSize: 31, fontWeight: 900, color: C.ink, marginTop: 14 }}>
                    {s.steps[k].show}
                  </div>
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

/** S12: Recap: a Python file */
const S12: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.cyan} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · .py FILE" color={C.cyan} solid size={26} icon="📄" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 30 }}>
              <Pill text="hello.py (.py extension)" color={C.cyan} solid size={24} />
              <Pill text="Save with Ctrl+S before running" color={C.green} solid size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES: Record<number, React.FC<V8Props>> = {
  6: S06,
  7: S07,
  8: S08,
  9: S09,
  10: TryItSceneView,
  11: TryItSceneView,
  12: S12,
};
