import React from "react";
import { C, MONO } from "../theme";
import {
  AppShowcaseScene,
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V2Props,
  sceneMeta,
} from "../ui";

export const S17: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Idea 2 begins: Why writing rules fails for Spam"
    nodes={[
      { icon: "📨🚨", sub: "Thousands of sneaky tricks", color: C.amber },
      { icon: "🤯", sub: "Tricks change faster than hand-rules", color: C.rose },
      { icon: "🧠✨", sub: "Teach computer from examples instead!", color: C.green },
    ]}
  />
);

export const S18: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Essential Words in Learning Systems"
    cards={[
      { icon: "📊", sub: "Raw information fed in.", color: C.blue },
      { icon: "🏷️", sub: "One item paired with its right answer.", color: C.cyan },
      { icon: "🧠", sub: "Patterns stored after studying examples.", color: C.violet },
    ]}
  />
);

export const S19: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="The Rules Way: Classic Programming"
    sep="+"
    nodes={[
      { icon: "📊", sub: "Inputs fed in", color: C.blue, pill: "DATA" },
      { icon: "🧑‍💻📜", sub: "Exact rules typed by people", color: C.violet, pill: "+ HUMAN RULES" },
      { icon: "✅", sub: "Great for clear exact tasks", color: C.green, pill: "= ANSWERS" },
    ]}
  />
);

/* SCENE 20: Rules Example — PIN Check Keypad Mockup */
export const S20: React.FC<V2Props> = (p) => (
  <AppShowcaseScene
    {...p}
    mockupTitle="🔐 BANK PIN CHECKER (RULES)"
    mockupColor={C.blue}
    renderMockup={(active) => (
      <div style={{ display: "grid", gap: 22, alignContent: "center", height: 390, textAlign: "center" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: C.sub }}>
          {active === 0 ? "Fixed Rule: Digits must equal 4" : active === 1 ? "Checking Typed Length..." : "Rule Result Applied"}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          {["4", "8", "2", "9"].map((d) => (
            <div key={d} style={{ width: 78, height: 88, borderRadius: 18, background: active >= 1 ? C.tintInfoBg : C.surface, border: `3px solid ${active >= 1 ? C.blue : C.border}`, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 42, fontWeight: 900, color: C.ink }}>
              {d}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
          <Pill text="4 digits ➔ ✅ ACCEPT" color={C.green} size={24} solid={active >= 2} />
          <Pill text="Otherwise ➔ ❌ REJECT" color={C.rose} size={24} />
        </div>
      </div>
    )}
  />
);

export const S21: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="The Learning Way: Machine Learning Flip"
    sep="+"
    nodes={[
      { icon: "📊", sub: "Many labelled inputs", color: C.blue, pill: "DATA" },
      { icon: "🏷️", sub: "Known answers alongside data", color: C.green, pill: "+ ANSWERS" },
      { icon: "🧠", sub: "Computer discovers rules (= Model)", color: C.violet, pill: "= MODEL" },
    ]}
  />
);

/* SCENE 22: Learning Example — 3 Labelled Message Cards */
export const S22: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rows = [
    { msg: '"win a free prize"', tag: "SPAM 🚫", c: C.rose, bg: C.tintErrBg },
    { msg: '"lunch at one"', tag: "NOT SPAM ✅", c: C.green, bg: C.tintOkBg },
    { msg: '"free offer, click now"', tag: "SPAM 🚫", c: C.rose, bg: C.tintErrBg },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" style={{ left: 96, top: 155 }}>
        <Pill text="Labelled Messages Fed to Computer During Training" size={28} solid color={s.accent} />
      </Reveal>
      <div style={{ position: "absolute", left: 96, top: 240, width: 1728, display: "flex", gap: 36 }}>
        {rows.map((r, k) => {
          const isCur = active === k;
          return (
            <Reveal key={r.msg} at={L[k]} dir="scale" style={{ width: 552 }}>
              <Card w={552} h={445} pad={32} ring={isCur ? C.amber : r.c} bg={isCur ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Pill text={r.tag} color={r.c} size={22} solid />
                  <Pill text={s.steps[k].label} color={isCur ? C.amber : r.c} size={20} />
                </div>
                <div style={{ padding: "24px", borderRadius: 20, background: r.bg, border: `2px solid ${r.c}`, fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>
                  {r.msg}
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: C.ink }}>{s.steps[k].show}</div>
              </Card>
            </Reveal>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 23: What the computer notices */
export const S23: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Patterns Discovered = The Learned Model"
    cards={[
      { icon: "🚨", sub: '"free" and "prize" scream SPAM.', color: C.rose },
      { icon: "🥗", sub: '"lunch" looks like a normal friend.', color: C.green },
      { icon: "🧠", sub: "These word weights ARE the model!", color: C.violet },
    ]}
  />
);

/* SCENE 24: Judging a new message — Interactive Spam Detector Mockup */
export const S24: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Judging a Brand-New Message With the Model"
    nodes={[
      { icon: "📩", sub: '"claim your prize now"', color: C.blue, pill: "NEW INPUT" },
      { icon: "🔍", sub: 'Flags "prize" from past spam', color: C.violet, pill: "MODEL SPOTS" },
      { icon: "🚫", sub: "High spam probability!", color: C.rose, pill: "PREDICTION" },
    ]}
  />
);

/* SCENE 25: Which way is better? — Split Rules vs Learning */
export const S25: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="up" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={135} pad={26} ring={active === 0 ? C.amber : C.cyan} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>⚖️ {s.steps[0].show}</span>
            <Pill text={s.steps[0].label} color={C.cyan} size={22} solid />
          </div>
        </Card>
      </Reveal>
      <Reveal at={L[1]} dir="left" style={{ left: 96, top: 330, width: 830 }}>
        <Card w={830} h={365} pad={34} ring={active === 1 ? C.amber : C.blue} bg={active === 1 ? C.hlBg : C.tintInfoBg} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="📜 RULES WAY" color={C.blue} size={26} solid />
            <Pill text={s.steps[1].label} color={C.blue} size={20} />
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.sub }}>PIN checks, formulas, calculators</div>
        </Card>
      </Reveal>
      <Reveal at={L[2]} dir="right" style={{ left: 970, top: 330, width: 854 }}>
        <Card w={854} h={365} pad={34} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="🧠 LEARNING WAY" color={C.green} size={26} solid />
            <Pill text={s.steps[2].label} color={C.green} size={20} />
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.sub }}>Spam filters, faces, voice &amp; photos</div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S26: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Garbage In = Garbage Out: Examples Decide Quality"
    cards={[
      { icon: "💎", sub: "Clean, accurate training data builds smart models.", color: C.blue },
      { icon: "❌", sub: "Wrong labels teach wrong habits.", color: C.rose },
      { icon: "📉", sub: "A tiny sample cannot generalize well.", color: C.amber },
    ]}
  />
);

export const S27: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S28: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S29: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S30: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const S31: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.blue} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 2 RECAP · RULES vs LEARNING" color={C.blue} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 36 }}>
            <Pill text="📜 Rules = Data + Human Rules ➔ Answers" color={C.blue} size={26} />
            <Pill text="🧠 Learning = Data + Answers ➔ Model" color={C.green} size={26} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES = [S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31];
