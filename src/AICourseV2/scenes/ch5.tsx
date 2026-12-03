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

export const S40: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Idea 4: Deep Learning (DL)"
    cards={[
      { icon: "🕸️", sub: "Uses layered networks inspired by brains.", color: C.amber },
      { icon: "🧩", sub: "Special family inside Machine Learning.", color: C.green },
      { icon: "🐢", sub: "We explore networks calmly in a later phase.", color: C.blue },
    ]}
  />
);

/* SCENE 41: Neural network picture — 3 Layers Visual */
export const S41: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const layers = ["Layer 1 (Input Units)", "Layer 2 (Hidden Layers)", "Layer 3 (Output)"];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={310} pad={32} ring={C.amber}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 70px 1fr 70px 1fr", alignItems: "center", gap: 16, height: "100%" }}>
            {layers.map((name, k) => {
              const shown = active >= k;
              const isCur = active === k;
              return (
                <React.Fragment key={name}>
                  <div style={{ padding: "24px", borderRadius: 22, background: !shown ? C.surface : isCur ? C.hlBg : C.tintInfoBg, border: `3px solid ${!shown ? C.border : isCur ? C.amber : C.blue}`, opacity: !shown ? 0.35 : 1, textAlign: "center", display: "grid", gap: 18 }}>
                    <div style={{ fontSize: 26, fontWeight: 900, color: C.ink }}>{name}</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
                      {[0, 1, 2].map((u) => (
                        <span key={u} style={{ width: 38, height: 38, borderRadius: 999, background: isCur ? C.amber : C.blue, display: "inline-block" }} />
                      ))}
                    </div>
                  </div>
                  {k < 2 && <div style={{ textAlign: "center", fontSize: 52, fontWeight: 900, color: active > k ? C.amber : C.border }}>➔</div>}
                </React.Fragment>
              );
            })}
          </div>
        </Card>
      </Reveal>

      <div style={{ position: "absolute", left: 96, top: 505, width: 1728, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {s.steps.map((st, k) => (
          <Reveal key={k} at={L[k]} dir="up" style={{ width: "100%" }}>
            <Card w="100%" h={195} pad={24} ring={active === k ? C.amber : C.border} bg={active === k ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
              <Pill text={st.label} color={active === k ? C.amber : C.blue} size={20} solid={active === k} />
              <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{st.show}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S42: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Strengths & Heavy Requirements of Deep Learning"
    cards={[
      { icon: "🖼️🎙️", sub: "Shines on photos, speech & natural text.", color: C.green },
      { icon: "📚", sub: "Usually needs massive datasets.", color: C.blue },
      { icon: "⚡🖥️", sub: "Requires strong GPUs & energy.", color: C.amber },
    ]}
  />
);

export const S43: React.FC<V2Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Generative AI = AI That Creates Brand-New Content"
    nodes={[
      { icon: "✨", sub: "Not just labels — creates new output", color: C.amber, pill: "GENERATIVE" },
      { icon: "📝🖼️🎵", sub: "Produces stories, images, songs, Python", color: C.violet, pill: "NEW CONTENT" },
      { icon: "💬", sub: "Modern AI assistants use it daily", color: C.green, pill: "EXAMPLE" },
    ]}
  />
);

export const S44: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="LLM = Large Language Model"
    cards={[
      { icon: "🤖", sub: "Stands for Large Language Model.", color: C.blue },
      { icon: "📚", sub: "Trained on billions of pages of text.", color: C.violet },
      { icon: "⚙️", sub: "Drives conversational AI chatbots.", color: C.green },
    ]}
  />
);

/* SCENE 45: How a chatbot writes — Interactive Chat Mockup */
export const S45: React.FC<V2Props> = (p) => (
  <AppShowcaseScene
    {...p}
    mockupTitle="💬 HOW A CHATBOT WRITES"
    mockupColor={C.violet}
    renderMockup={(active) => (
      <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
        <div style={{ padding: "16px 22px", borderRadius: 18, background: C.tintInfoBg, border: `2px solid ${C.blue}`, fontSize: 26, fontWeight: 800, color: C.tintInfoInk }}>
          🧑 You: "Explain gravity simply"
        </div>
        <div style={{ padding: "20px 24px", borderRadius: 18, background: active >= 1 ? C.hlBg : C.surface, border: `2.5px solid ${active >= 1 ? C.amber : C.border}`, fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>
          {active === 0 ? "🤖 Reading prompt..." : active === 1 ? "🤖 Gravity | pulls | objects | ..." : "🤖 Next piece picked by patterns!"}
        </div>
        {active >= 2 && (
          <div style={{ padding: "14px 20px", borderRadius: 14, background: C.tintOkBg, border: `2px solid ${C.green}`, fontSize: 24, fontWeight: 800, color: C.tintOkInk }}>
            🔍 Token-by-token probability guessing
          </div>
        )}
      </div>
    )}
  />
);

/* Nested Circles Shared Visual */
const NestedCirclesPanel: React.FC<{ active: number; showGenAi?: boolean; steps: Array<{ label: string; show: string }> }> = ({ active, showGenAi = false, steps }) => (
  <>
    <Reveal at={0} dir="scale" style={{ left: 96, top: 165, width: 1728 }}>
      <Card w={1728} h={310} pad={28} ring={C.blue}>
        <div style={{ width: "100%", height: "100%", borderRadius: 999, padding: "18px 36px", boxSizing: "border-box", background: active === 0 ? C.hlBg : C.tintInfoBg, border: `4px solid ${active === 0 ? C.amber : C.blue}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.tintInfoInk }}>1. AI (Largest)</div>
          <div style={{ flex: 1, height: 196, borderRadius: 999, padding: "14px 30px", boxSizing: "border-box", background: active < 1 && !showGenAi ? C.surface : active === 1 && !showGenAi ? C.hlBg : C.tintOkBg, border: `4px solid ${active < 1 && !showGenAi ? C.border : active === 1 && !showGenAi ? C.amber : C.green}`, opacity: active >= 1 || showGenAi ? 1 : 0.35, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 22 }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.tintOkInk }}>2. Machine Learning</div>
            <div style={{ flex: 1, height: 126, borderRadius: 999, padding: "12px 26px", boxSizing: "border-box", background: active < 2 && !showGenAi ? C.surface : C.hlBg, border: `4px solid ${active < 2 && !showGenAi ? C.border : C.amber}`, opacity: active >= 2 || showGenAi ? 1 : 0.35, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
              <span style={{ fontSize: 28, fontWeight: 900, color: C.violet }}>3. Deep Learning</span>
              {showGenAi && <Pill text="✨ Generative AI / LLM" color={C.amber} size={24} solid />}
            </div>
          </div>
        </div>
      </Card>
    </Reveal>
    <div style={{ position: "absolute", left: 96, top: 505, width: 1728, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
      {steps.map((st, k) => (
        <Card key={k} w="100%" h={195} pad={24} ring={active === k ? C.amber : C.border} bg={active === k ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ opacity: active >= k ? 1 : 0.35, display: "grid", alignContent: "space-between" }}>
          <Pill text={st.label} color={active === k ? C.amber : C.blue} size={20} solid={active === k} />
          <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{st.show}</div>
        </Card>
      ))}
    </div>
  </>
);

export const S46: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <NestedCirclesPanel active={active} steps={s.steps} />
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S47: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <NestedCirclesPanel active={active} showGenAi steps={s.steps} />
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S48: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Important Warning: The Limits of Chatbots"
    cards={[
      { icon: "🎭", sub: "Smooth confident grammar can hide errors.", color: C.rose },
      { icon: "🪄", sub: "Fake citations, dates & facts happen.", color: C.amber },
      { icon: "✅", sub: "Treat chatbot answers as a first draft to verify.", color: C.green },
    ]}
  />
);

export const S49: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Your 3 Safe Habits With Any AI Chatbot"
    cards={[
      { icon: "🤔", sub: "Use your own common sense first.", color: C.blue },
      { icon: "🏛️", sub: "Verify critical info on official trusted sites.", color: C.green },
      { icon: "🔒", sub: "Zero PINs, passwords, or private IDs!", color: C.rose },
    ]}
  />
);

export const S50: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S51: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const S52: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.amber} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 4 RECAP · THE FOUR WORDS" color={C.amber} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>
            <Pill text="AI (Outer Circle)" color={C.blue} size={26} solid />
            <Pill text="ML (Patterns)" color={C.green} size={26} />
            <Pill text="DL (Layers)" color={C.violet} size={26} />
            <Pill text="GenAI (Creates)" color={C.amber} size={26} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES = [S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52];
