import React from "react";
import { C, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  TryItSceneView,
  V2Props,
  sceneMeta,
} from "../ui";

export const S32: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Idea 3: Machine Learning (ML)"
    cards={[
      { icon: "📊🔍", sub: "Automatically extracts clues from data.", color: C.violet },
      { icon: "✋", sub: "Nobody manually codes 10,000 rules.", color: C.blue },
      { icon: "📈", sub: "More clean, labelled data makes it stronger.", color: C.green },
    ]}
  />
);

/* SCENE 33: Training and prediction — 2-Phase Split + Caution Banner */
export const S33: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 70px 1fr", alignItems: "center", gap: 16 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="1. TRAINING STEP" color={C.blue} size={24} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>📚 {s.steps[0].show}</div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: C.tintInfoBg, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.tintInfoInk }}>
              Examples ➔ Builds the Model
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="scale"><div style={{ textAlign: "center", fontSize: 54, fontWeight: 900, color: C.violet }}>➔</div></Reveal>

        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="2. PREDICTION STEP" color={C.green} size={24} solid />
              <Pill text={s.steps[1].label} color={C.green} size={20} />
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>🎯 {s.steps[1].show}</div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: C.tintOkBg, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.tintOkInk }}>
              New Input ➔ Model Gives Answer
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[2]} dir="up" style={{ left: 96, top: 535, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active >= 2 ? C.amber : C.rose} bg={active >= 2 ? C.hlBg : C.tintErrBg}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontSize: 48 }}>⚠</span>
              <span style={{ fontSize: 38, fontWeight: 900, color: C.tintErrInk }}>{s.steps[2].show}</span>
            </div>
            <Pill text={s.steps[2].label} color={C.rose} size={24} solid />
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 34: Studying for an exam analogy */
export const S34: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Exam Analogy: How Training & Prediction Compare"
    cards={[
      { icon: "📖", sub: "Studying old questions & solutions beforehand.", color: C.blue },
      { icon: "📝", sub: "Answering unseen questions in the test.", color: C.green },
      { icon: "🤖≠🧑", sub: "Matches statistical patterns — no human understanding.", color: C.amber },
    ]}
  />
);

/* SCENE 35: Why more examples help — 10 vs 10,000 Photos Meter */
export const S35: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 185, width: 530 }}>
        <Card w={530} h={505} pad={34} ring={active === 0 ? C.amber : C.rose} bg={active === 0 ? C.hlBg : C.tintErrBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="SMALL DATA" color={C.rose} size={22} solid /></div>
          <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: C.rose }}>10 🐱</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ fontSize: 22, color: C.sub }}>Misses angles &amp; lighting!</div>
        </Card>
      </Reveal>
      <Reveal at={L[1]} dir="up" style={{ left: 662, top: 185, width: 580 }}>
        <Card w={580} h={505} pad={34} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="LARGE DATA" color={C.green} size={22} solid /></div>
          <div style={{ fontFamily: MONO, fontSize: 60, fontWeight: 900, color: C.green }}>10,000 🐱</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          <div style={{ fontSize: 22, color: C.sub }}>Strong, reliable patterns!</div>
        </Card>
      </Reveal>
      <Reveal at={L[2]} dir="right" style={{ left: 1278, top: 185, width: 546 }}>
        <Card w={546} h={505} pad={34} ring={active >= 2 ? C.amber : C.violet} bg={active >= 2 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="DIVERSITY RULE" color={C.violet} size={22} solid /></div>
          <div style={{ fontSize: 64 }}>🎨🌅🐈‍⬛</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          <div style={{ fontSize: 22, color: C.sub }}>Not 10,000 copies of 1 photo!</div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S36: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Classic Ways Machine Learning Goes Wrong"
    cards={[
      { icon: "📉", sub: "Not enough samples to spot true rules.", color: C.amber },
      { icon: "⚖️", sub: "Biased or mislabelled inputs create unfair bias.", color: C.rose },
      { icon: "🌍", sub: "Clean lab photos won't match dark night cameras!", color: C.violet },
    ]}
  />
);

export const S37: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S38: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const S39: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.violet} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 3 RECAP · MACHINE LEARNING" color={C.violet} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
            <Pill text="📚 1. Examples" color={C.blue} size={26} />
            <Pill text="➔ ⚙️ 2. Training" color={C.violet} size={26} />
            <Pill text="➔ 🎯 3. Prediction" color={C.green} size={26} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES = [S32, S33, S34, S35, S36, S37, S38, S39];
