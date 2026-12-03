import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Pop, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V2Props, sceneMeta } from "../ui";

export const S53: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="AI Reality Check: Grounded Understanding"
    cards={[
      { icon: "🪄❌", sub: "Math & code finding statistical patterns.", color: C.rose },
      { icon: "🔍", sub: "Recognises what repeated across training data.", color: C.blue },
      { icon: "💎", sub: "Good examples in ➔ Better predictions out.", color: C.green },
    ]}
  />
);

export const S54: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Smart Questions to Ask About Any AI"
    cards={[
      { icon: "1️⃣📥", sub: "What goes IN? (Text, voice, photo)", color: C.blue },
      { icon: "2️⃣📚", sub: "Which labelled examples trained it?", color: C.green },
      { icon: "3️⃣⚠", sub: "Where could patterns fool it?", color: C.amber },
    ]}
  />
);

export const S55: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const S56: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Your Path Ahead in This Course"
    nodes={[
      { icon: "🛠️", sub: "Go from user to AI engineer", color: C.blue, pill: "BUILD" },
      { icon: "🧪", sub: "Measure accuracy & find flaws", color: C.violet, pill: "TEST" },
      { icon: "🏆", sub: "Testing separates pros from hype", color: C.green, pill: "REAL SKILL" },
    ]}
  />
);

export const S57: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Smart Memory Schedule — Keep Everything Fresh"
    nodes={[
      { icon: "📅", sub: "Quick 5-min recap tomorrow", color: C.blue, pill: "DAY 1" },
      { icon: "📆", sub: "Sketch the 3 circles next week", color: C.violet, pill: "WEEK 1" },
      { icon: "🗓️", sub: "Locked into long-term memory!", color: C.green, pill: "MONTH 1" },
    ]}
  />
);

export const S58: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Next Video Preview"
    cards={[
      { icon: "💼", sub: "Roles, real stats & career prep.", color: C.blue },
      { icon: "🚫", sub: "Still zero software setup required.", color: C.amber },
      { icon: "📓", sub: "Keep notes ready for Video 3.", color: C.green },
    ]}
  />
);

export const S59: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="🧠 THE 4 WORDS" color={C.blue} size={24} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintInfoInk, background: C.tintInfoBg, padding: "12px 18px", borderRadius: 14 }}>
              AI ⊃ Machine Learning ⊃ Deep Learning ⊃ GenAI
            </div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 1 ? C.amber : C.violet} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="⚖️ TWO WAYS" color={C.violet} size={24} solid />
              <Pill text={s.steps[1].label} color={C.violet} size={20} />
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintVioletInk, background: C.tintVioletBg, padding: "12px 18px", borderRadius: 14 }}>
              Exact Task ➔ Rules | Many Patterns ➔ Learning
            </div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={L[2]} dir="up" style={{ left: 96, top: 535, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : C.tintOkBg}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontSize: 52 }}>🐢✨</span>
              <span style={{ fontSize: 42, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</span>
            </div>
            <Pill text={s.steps[2].label} color={C.green} size={24} solid />
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S60: React.FC<V2Props> = ({ idx, dur }) => {
  const { s, L, f, badge } = sceneMeta(idx, dur, null);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={C.green} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 190, width: 1728 }}>
        <Pop at={L[0]}>
          <Card w={1728} h={560} ring={C.green} bg={C.tintOkBg} pad={46}>
            <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 26, textAlign: "center" }}>
              <div>
                <Pill text="NEXT · VIDEO 3 (V003)" size={28} color={C.green} solid />
              </div>
              <div style={{ fontSize: 58, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                AI Jobs: Roles, Skills &amp; Honest Picture
              </div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.tintOkInk }}>
                What Companies Ask For, Real Numbers With Sources &amp; How Projects Help
              </div>
              {f >= L[1] && (
                <Pop at={L[1]}>
                  <div
                    style={{
                      display: "inline-block",
                      marginTop: 8,
                      padding: "16px 40px",
                      borderRadius: 999,
                      background: C.hlBg,
                      border: `3px solid ${C.amber}`,
                      fontSize: 36,
                      fontWeight: 900,
                      color: C.ink,
                    }}
                  >
                    మళ్ళీ కలుద్దాం! See you slowly in Video 3! 👋
                  </div>
                </Pop>
              )}
            </div>
          </Card>
        </Pop>
      </div>
      <Sfx name="pop" at={L[0]} vol={0.3} />
      <Sfx name="chime" at={L[1] ?? L[0] + 60} vol={0.45} />
    </>
  );
};

export const CH6_SCENES = [S53, S54, S55, S56, S57, S58, S59, S60];
