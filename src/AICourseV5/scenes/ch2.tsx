import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V5Props,
  sceneMeta,
} from "../ui";

/** S06: Why install Python? */
const S06: React.FC<V5Props> = (p) => (
  <StepChainScene
    {...p}
    banner="WHY INSTALL PYTHON · Computer కి Helper కావాలి"
    nodes={[
      { icon: "💻❓", color: C.rose, sub: "మీ computer కి తనంతట తానుగా Python భాష తెలియదు." },
      { icon: "🧩", color: C.amber, sub: "అది అర్థం కావడానికి ఒక ప్రత్యేక helper program కావాలి." },
      { icon: "🐍⚙️", color: C.green, sub: "ఆ helper program నే Python interpreter అంటారు." },
    ]}
  />
);

/** S07: What is the interpreter? */
const S07: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="PYTHON INTERPRETER · Instructions ని Run చేసే Program"
    cards={[
      { icon: "📖▶️", color: C.cyan, sub: "మీరు రాసిన Python instructions ని చదివి వెంటనే అమలు చేస్తుంది." },
      { icon: "📦", color: C.blue, sub: "Python install చేయడమే మీ system లో interpreter వేయడం." },
      { icon: "🆓", color: C.green, sub: "Python పూర్తిగా ఉచితం — python.org లో free గా దొరుకుతుంది." },
    ]}
  />
);

/** S08: Version numbers — 3.14.6 Major / Minor / Micro breakdown */
const S08: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const parts = [
    { num: "3", title: "MAJOR", desc: "పెద్ద మార్పులు (Major releases)", color: C.blue },
    { num: "14", title: "MINOR", desc: "కొత్త features (Every year)", color: C.cyan },
    { num: "6", title: "MICRO", desc: "చిన్న bug fixes (Updates)", color: C.green },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
          <Reveal at={L[0]} dir="left" style={{ flex: 1 }}>
            <Card ring={active === 0 ? C.amber : C.cyan} pad={26}>
              <Pill text={s.steps[0].label} color={C.cyan} solid size={21} />
              <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                {s.steps[0].show}
              </div>
            </Card>
          </Reveal>
          <Reveal at={L[1]} dir="right" style={{ flex: 1 }}>
            <Card ring={active === 1 ? C.amber : C.blue} pad={26} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text={s.steps[1].label} color={C.blue} solid size={21} />
                <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                  {s.steps[1].show}
                </div>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 54, fontWeight: 900, color: C.blue, background: C.tintInfoBg, padding: "12px 26px", borderRadius: 18, border: `2px solid ${C.blue}` }}>
                3.14.6
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal at={L[2]} dir="up" style={{ flex: 1, display: "flex" }}>
          <Card ring={active === 2 ? C.amber : C.cyan} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text={s.steps[2].show} color={C.cyan} solid size={23} icon="🔎" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginTop: 18 }}>
              {parts.map((pt) => (
                <div key={pt.title} style={{ background: `${pt.color}12`, border: `2px solid ${pt.color}`, borderRadius: 20, padding: "20px 24px", textAlign: "center" }}>
                  <div style={{ fontFamily: MONO, fontSize: 58, fontWeight: 900, color: pt.color }}>{pt.num}</div>
                  <Pill text={pt.title} color={pt.color} solid size={20} />
                  <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.ink, marginTop: 10 }}>{pt.desc}</div>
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

/** S09: Why the version matters */
const S09: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHY VERSION MATTERS · అందరం ఒకే Version ఎందుకు వాడుతున్నాం"
    cards={[
      { icon: "⚖️", color: C.cyan, sub: "వేర్వేరు Python versions మధ్య చిన్న తేడాలు ఉంటాయి." },
      { icon: "🧱", color: C.violet, sub: "NumPy లాంటి ready-made libraries కొన్ని versions కే పనిచేస్తాయి." },
      { icon: "🎯", color: C.green, sub: "అందుకే course మొత్తానికి అందరం ఒకే version ఎంచుకుంటాం." },
    ]}
  />
);

/** S10: Which version to use — 3.14.2+ vs Avoid 3.14.1 */
const S10: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 30 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Reveal at={L[0]} dir="left" style={{ flex: 1, display: "flex" }}>
            <Card ring={active === 0 ? C.amber : C.green} bg={C.tintOkBg} pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill text="RECOMMENDED CHOICE" color={C.green} solid size={23} icon="✅" />
                <span style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.green }}>3.14.2+</span>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.tintOkInk }}>
                {s.steps[0].show}
              </div>
              <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.tintOkInk }}>
                Python 3.14.2 లేదా అంతకంటే కొత్త 3.14.x versions వాడండి
              </div>
            </Card>
          </Reveal>

          <Reveal at={L[1]} dir="left" style={{ flex: 0.85, display: "flex" }}>
            <Card ring={active === 1 ? C.amber : C.cyan} pad={30} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <Pill text="ALSO COMPATIBLE" color={C.cyan} solid size={21} icon="👍" />
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 12 }}>
                  {s.steps[1].show}
                </div>
              </div>
              <span style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.cyan }}>3.13</span>
            </Card>
          </Reveal>
        </div>

        <Reveal at={L[2]} dir="right" style={{ display: "flex" }}>
          <Card ring={active === 2 ? C.amber : C.rose} bg={C.tintErrBg} pad={38} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill text="DO NOT USE" color={C.rose} solid size={24} icon="🚫" />
                <span style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.rose }}>3.14.1</span>
              </div>
              <div style={{ fontSize: 72, margin: "24px 0 16px" }}>⛔</div>
              <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 900, color: C.tintErrInk }}>
                {s.steps[2].show}
              </div>
            </div>
            <div style={{ background: "#FFFFFF", border: `2px solid ${C.rose}`, borderRadius: 18, padding: "18px 22px", fontFamily: FONT, fontSize: 25, fontWeight: 800, color: C.ink }}>
              తర్వాత మనం వాడే <span style={{ fontFamily: MONO, color: C.rose }}>torchvision</span> library సరిగ్గా 3.14.1 ని reject చేస్తుంది!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S11: The front page trap — 3.15 vs 3.14 */
const S11: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="python.org Front Page" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="left" style={{ display: "flex" }}>
          <Card ring={active <= 1 ? C.amber : C.rose} bg={C.tintWarnBg} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="FRONT PAGE TRAP" color={C.amber} solid size={23} icon="⚠️" />
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 22 }}>
                {s.steps[0].show}
              </div>
              <Reveal at={L[1]} dir="up" style={{ marginTop: 20 }}>
                <div style={{ background: "#FFFFFF", border: `2px solid ${C.amber}`, borderRadius: 18, padding: "18px 22px" }}>
                  <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.amber }}>Download Python 3.15.2</div>
                  <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.sub, marginTop: 8 }}>
                    {s.steps[1].show}
                  </div>
                </div>
              </Reveal>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.tintWarnInk }}>
              చాలా కొత్తది కాబట్టి అన్ని course libraries ఇంకా 3.15 తో test కాలేదు.
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[2]} dir="right" style={{ display: "flex" }}>
          <Card ring={active === 2 ? C.amber : C.green} bg={C.tintOkBg} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="COURSE CHOICE" color={C.green} solid size={23} icon="✅" />
              <div style={{ fontSize: 66, margin: "22px 0 12px" }}>🐍🎯</div>
              <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.tintOkInk, lineHeight: 1.25 }}>
                {s.steps[2].show}
              </div>
            </div>
            <div style={{ background: "#FFFFFF", border: `2px solid ${C.green}`, borderRadius: 18, padding: "18px 22px", fontFamily: FONT, fontSize: 25, fontWeight: 800, color: C.ink }}>
              మనం course అంతా 3.14 తో test చేశాం — కాబట్టి 3.14 మాత్రమే ఎంచుకోండి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S12: How long is 3.14 supported? */
const S12: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Official Python Support" />

      <div style={{ position: "absolute", left: 96, top: 168, width: 1728, height: 545, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, flex: 1 }}>
          <Reveal at={L[0]} dir="left" style={{ display: "flex" }}>
            <Card ring={active === 0 ? C.amber : C.green} bg={C.tintOkBg} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill text="BUG-FIX SUPPORT" color={C.green} solid size={22} />
                <span style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.green }}>Oct 2030</span>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.tintOkInk }}>
                {s.steps[0].show}
              </div>
              <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.tintOkInk }}>
                చాలా ఏళ్ల పాటు official support ఉంటుంది
              </div>
            </Card>
          </Reveal>

          <Reveal at={L[1]} dir="right" style={{ display: "flex" }}>
            <Card ring={active === 1 ? C.amber : C.cyan} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill text="SECURITY FIXES ONLY" color={C.cyan} solid size={22} />
                <span style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.cyan }}>Oct 2029</span>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.ink }}>
                {s.steps[1].show}
              </div>
              <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.sub }}>
                పాత projects కోసం 3.13 కూడా సురక్షితమే
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal at={L[2]} dir="up">
          <Card ring={active === 2 ? C.amber : C.blue} bg={C.tintInfoBg} pad={24} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT, fontSize: 32, fontWeight: 900, color: C.ink }}>
              ✅ {s.steps[2].show}
            </span>
            <Pill text="My suggestion: choose 3.14" color={C.blue} solid size={22} />
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S15: Recap: Python and versions */
const S15: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.cyan} bg={C.tintInfoBg} pad={52}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <Pill text="KEY TAKEAWAY · IDEA 1" color={C.cyan} solid size={26} icon="🐍" />
              <Pop at={L[0] + 6}>
                <Pill text="3.14.2+ ✓   |   3.14.1 ✗" color={C.blue} size={24} />
              </Pop>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Interpreter runs Python" color={C.blue} solid size={23} />
              <Pill text="major.minor.micro" color={C.cyan} solid size={23} />
              <Pill text="Use 3.14.2+ (Avoid 3.14.1)" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES: Record<number, React.FC<V5Props>> = {
  6: S06,
  7: S07,
  8: S08,
  9: S09,
  10: S10,
  11: S11,
  12: S12,
  13: TryItSceneView,
  14: TryItSceneView,
  15: S15,
};
