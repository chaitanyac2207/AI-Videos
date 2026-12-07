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
  V5Props,
  sceneMeta,
} from "../ui";

/** S16: What is the terminal? */
const S16: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 160, width: 1728, height: 560, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
            const icon = ["🪟", "⌨️", "📜"][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontSize: 42 }}>{icon}</span>
                  <div>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                    <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.violet} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="TERMINAL WINDOW" color={C.cyan} solid size={22} />
              <span style={{ fontFamily: MONO, fontSize: 22, color: "#94A3B8" }}>Command + Enter</span>
            </div>
            <div style={{ background: "#0B1220", borderRadius: 18, padding: 26, border: "2px solid #334155", fontFamily: MONO, fontSize: 28, lineHeight: 1.75, color: "#F8FAFC" }}>
              <div style={{ color: "#94A3B8" }}># Type a written instruction:</div>
              <div>
                <span style={{ color: "#34D399" }}>&gt; </span>python3 --version
              </div>
              <div style={{ color: "#38BDF8" }}>Python 3.14.6</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              Mouse తో click చేయకుండా keyboard తో commands ఇచ్చే text window ఇదే!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S17: How to open it — Windows / Mac / Linux */
const S17: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="OPEN TERMINAL ON YOUR OS · మీ System కి తగిన పద్ధతి"
    cards={[
      { icon: "🪟", color: C.blue, sub: "Start menu నొక్కి PowerShell అని type చేయండి." },
      { icon: "🍎", color: C.violet, sub: "Command + Space నొక్కి Terminal అని type చేయండి." },
      { icon: "🐧", color: C.amber, sub: "Apps menu లో Terminal (లేదా Ctrl + Alt + T)." },
    ]}
  />
);

/** S18: Type exactly */
const S18: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="COMMAND TYPING RULES · తప్పులు లేకుండా Type చేయండి"
    cards={[
      { icon: "👀", color: C.violet, sub: "Screen మీద కనిపించింది అక్షరం పొల్లుపోకుండా రాయండి." },
      { icon: "➖", color: C.amber, sub: "చిన్న space లేదా dash మారినా command పనిచేయదు." },
      { icon: "⏎", color: C.green, sub: "పూర్తిగా type చేశాకే Enter key నొక్కండి." },
    ]}
  />
);

/** S19: Only a little today */
const S19: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="JUST ENOUGH FOR TODAY · ఈ రోజు కొంచెం మాత్రమే"
    cards={[
      { icon: "🔍", color: C.blue, sub: "ఈ రోజు version check చేయడానికి మాత్రమే వాడతాం." },
      { icon: "🎬", color: C.violet, sub: "Video 7 లో terminal గురించి పూర్తిగా నేర్చుకుంటాం." },
      { icon: "😊", color: C.green, sub: "మొదట్లో వింతగా అనిపించినా అస్సలు భయపడకండి." },
    ]}
  />
);

/** S21: Recap: the terminal */
const S21: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg={C.tintVioletBg} pad={52}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <Pill text="KEY TAKEAWAY · IDEA 2" color={C.violet} solid size={26} icon="💻" />
              <span style={{ fontSize: 54 }}>⌨️⏎</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Windows: PowerShell" color={C.blue} solid size={23} />
              <Pill text="Mac: Terminal" color={C.violet} solid size={23} />
              <Pill text="Linux: Terminal" color={C.amber} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES: Record<number, React.FC<V5Props>> = {
  16: S16,
  17: S17,
  18: S18,
  19: S19,
  20: TryItSceneView,
  21: S21,
};
