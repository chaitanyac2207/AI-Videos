import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Pop, Reveal, Sfx, StageHeading, StepChainScene, V3Props, sceneMeta } from "../ui";

export const S44: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Honest Sentences to Remember"
    cards={[
      { icon: "📋", sub: "Never judge a job only by its title.", color: C.blue },
      { icon: "🛠️", sub: "GitHub proof turns tight markets into open doors.", color: C.green },
      { icon: "⚖️", sub: "Beware anyone promising 100% placement.", color: C.rose },
    ]}
  />
);

export const S45: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Your Simple Weekly Plan Starting Today"
    cards={[
      { icon: "🪪", sub: "Pick one starter goal in your notebook.", color: C.blue },
      { icon: "⏰", sub: "Block realistic weekly hours you can keep.", color: C.amber },
      { icon: "📓", sub: "Write clearly after every lesson.", color: C.green },
    ]}
  />
);

export const S46: React.FC<V3Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Smart Memory Schedule — Keep Everything Fresh"
    nodes={[
      { icon: "📅", sub: "Quick 5-min recap tomorrow", color: C.blue, pill: "DAY 1" },
      { icon: "📆", sub: "Recall 4 roles & sources next week", color: C.violet, pill: "WEEK 1" },
      { icon: "🗓️", sub: "Locked into long-term memory!", color: C.green, pill: "MONTH 1" },
    ]}
  />
);

export const S47: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="What Comes Next in Video 4"
    cards={[
      { icon: "🎓", sub: "How to study & practice effectively.", color: C.blue },
      { icon: "🚫", sub: "Zero software setup needed yet.", color: C.amber },
      { icon: "📓", sub: "Keep notes ready for Video 4.", color: C.green },
    ]}
  />
);

export const S48: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="💼 4 KEY PILLARS" color={C.blue} size={24} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintInfoInk, background: C.tintInfoBg, padding: "12px 18px", borderRadius: 14 }}>
              Analyst / Scientist / ML / AI · Python &amp; SQL
            </div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 1 ? C.amber : C.violet} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="📑 VERIFY CLAIMS" color={C.violet} size={24} solid />
              <Pill text={s.steps[1].label} color={C.violet} size={20} />
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintVioletInk, background: C.tintVioletBg, padding: "12px 18px", borderRadius: 14 }}>
              Lightcast (Apr 2026) · foundit · Cognizant (Jun 2026)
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

export const S49: React.FC<V3Props> = ({ idx, dur }) => {
  const { s, L, f, badge } = sceneMeta(idx, dur, null);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={C.green} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 190, width: 1728 }}>
        <Pop at={L[0]}>
          <Card w={1728} h={560} ring={C.green} bg={C.tintOkBg} pad={46}>
            <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 26, textAlign: "center" }}>
              <div>
                <Pill text="NEXT · VIDEO 4 (V004)" size={28} color={C.green} solid />
              </div>
              <div style={{ fontSize: 58, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                How to Learn Well
              </div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.tintOkInk }}>
                Simple Habits, Spaced Practice &amp; Staying Steady Step by Step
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
                    మళ్ళీ కలుద్దాం! See you slowly in Video 4! 👋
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

export const CH6_SCENES = [S44, S45, S46, S47, S48, S49];
