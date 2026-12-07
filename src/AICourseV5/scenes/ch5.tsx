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
  V5Props,
  sceneMeta,
} from "../ui";

/** S33: macOS: download */
const S33: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="macOS · DOWNLOAD PYTHON 3.14"
    cards={[
      { icon: "🌐", color: C.amber, sub: "Safari లేదా Chrome లో python.org/downloads open చేయండి." },
      { icon: "🍎", color: C.blue, sub: "Front page లో 3.15 ఉన్నా, 3.14 release page లోకి వెళ్లండి." },
      { icon: "🚫", color: C.rose, sub: "ఈ course కోసం 3.15 ని ఎంచుకోకండి." },
    ]}
  />
);

/** S34: macOS: install */
const S34: React.FC<V5Props> = (p) => (
  <StepChainScene
    {...p}
    banner="macOS · RUN THE INSTALLER"
    nodes={[
      { icon: "📦", color: C.amber, sub: "Download చేసిన .pkg file ని double click చేయండి." },
      { icon: "👉", color: C.blue, sub: "Screen మీద వచ్చే Continue / Install steps follow అవ్వండి." },
      { icon: "⏳", color: C.green, sub: "Install పూర్తయ్యే వరకు ఆగండి." },
    ]}
  />
);

/** S35: macOS: check the version */
const S35: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="macOS Terminal" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.blue, C.rose][k];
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
          <Card ring={C.amber} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="MAC TERMINAL CHECK" color={C.amber} solid size={22} icon="🍎" />
            <div style={{ background: "#0B1220", borderRadius: 18, padding: 26, border: "2px solid #334155", fontFamily: MONO, fontSize: 28, color: "#F8FAFC", lineHeight: 1.75 }}>
              <div><span style={{ color: "#34D399" }}>% </span>python3 --version</div>
              <div style={{ color: "#38BDF8" }}>Python 3.14.x</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#CBD5E1" }}>
              Mac లో ఎప్పుడూ <span style={{ fontFamily: MONO, color: "#34D399" }}>python3</span> అనే వాడండి, <span style={{ fontFamily: MONO, color: "#F87171" }}>python</span> కాదు!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S36: macOS: read the result */
const S36: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="macOS RESULT · ఏం కనిపించాలి?"
    cards={[
      { icon: "✅", color: C.green, sub: "Python 3.14 మరియు చివరి number 2 లేదా ఎక్కువ ఉండాలి." },
      { icon: "🔀", color: C.amber, sub: "వేరే version చూపిస్తే మీ Mac లో రెండు Pythons ఉండొచ్చు." },
      { icon: "🛠️", color: C.blue, sub: "అలాంటి సమస్యలకు fixes ఈ video చివర్లో చూద్దాం." },
    ]}
  />
);

/** S37: Linux: check first */
const S37: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Linux Terminal" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.green, C.blue, C.amber][k];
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
          <Card ring={C.green} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="LINUX EXAMPLE OUTPUT" color={C.green} solid size={22} icon="🐧" />
            <div style={{ background: "#0B1220", borderRadius: 18, padding: 26, border: "2px solid #334155", fontFamily: MONO, fontSize: 27, color: "#F8FAFC", lineHeight: 1.7 }}>
              <div><span style={{ color: "#34D399" }}>$ </span>python3 --version</div>
              <div style={{ color: "#FBBF24" }}>Python 3.12.3</div>
              <div style={{ color: "#94A3B8", marginTop: 10 }}># With uv Python 3.14:</div>
              <div><span style={{ color: "#34D399" }}>$ </span>python --version</div>
              <div style={{ color: "#38BDF8" }}>Python 3.14.6</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              ముందు ఏ version ఉందో చూసి, 3.14 కాకపోతే next options చూద్దాం!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S38: Linux: if it is not 3.14 */
const S38: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="LINUX OPTIONS · 3.14 లేకపోతే ఈ మూడింటిలో ఒకటి"
    cards={[
      { icon: "📦", color: C.blue, sub: "మీ Linux package manager (apt/dnf) లో 3.14 ఉంటే దాన్ని వాడండి." },
      { icon: "⚡", color: C.amber, sub: "uv అనే tool ద్వారా సులభంగా Python 3.14 install చేయొచ్చు." },
      { icon: "🤖", color: C.green, sub: "మీ Linux distro పేరు చెప్పి Claude ని exact commands అడగండి." },
    ]}
  />
);

/** S39: What I tested, and what I did not — Honest Verification Log */
const S39: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Verification Honesty" />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 550, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        <Reveal at={L[0]} dir="left" style={{ display: "flex" }}>
          <Card ring={active === 0 ? C.amber : C.green} bg={C.tintOkBg} pad={38} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="EXECUTED BY ME [E]" color={C.green} solid size={23} icon="✅" />
              <div style={{ fontSize: 64, margin: "24px 0 12px" }}>🐧⚡</div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.tintOkInk }}>
                {s.steps[0].show}
              </div>
            </div>
            <div style={{ background: "#FFFFFF", border: `2px solid ${C.green}`, borderRadius: 16, padding: "16px 20px", fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.ink }}>
              Linux లో <span style={{ fontFamily: MONO }}>uv</span> ద్వారా Python 3.14.6 స్వయంగా run చేసి చూశాను.
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="right" style={{ display: "flex" }}>
          <Card ring={active >= 1 ? C.amber : C.amber} bg={C.tintWarnBg} pad={38} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="FROM OFFICIAL GUIDES [S]" color={C.amber} solid size={23} icon="📖" />
              <div style={{ fontSize: 64, margin: "24px 0 12px" }}>🪟🍎</div>
              <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.tintWarnInk }}>
                {s.steps[1].show}
              </div>
            </div>
            <Reveal at={L[2]} dir="up">
              <div style={{ background: "#FFFFFF", border: `2px solid ${C.amber}`, borderRadius: 16, padding: "16px 20px", fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.ink }}>
                {s.steps[2].show} — మీ real machine లో try చేసి చూడండి!
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S42: Recap: macOS and Linux */
const S42: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.amber} bg={C.tintWarnBg} pad={52}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <Pill text="KEY TAKEAWAY · macOS & LINUX" color={C.amber} solid size={26} icon="🍎🐧" />
              <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>python3 --version</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Mac: 3.14 installer + python3" color={C.blue} solid size={23} />
              <Pill text="Linux: check python3 + uv/pkg" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES: Record<number, React.FC<V5Props>> = {
  33: S33,
  34: S34,
  35: S35,
  36: S36,
  37: S37,
  38: S38,
  39: S39,
  40: TryItSceneView,
  41: TryItSceneView,
  42: S42,
};
