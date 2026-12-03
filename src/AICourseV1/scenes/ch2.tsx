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
  V1Props,
  sceneMeta,
} from "../ui";

/* SCENE 07: Why: think of making tea */
export const S07: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Idea 1 begins with an everyday habit: Tea ☕"
    cards={[
      { icon: "🫖", sub: "Picture how tea is made at home.", color: C.amber },
      { icon: "🪜", sub: "One small action happens after another.", color: C.cyan },
      { icon: "1️⃣", sub: "Steps must happen in the right sequence.", color: C.blue },
    ]}
  />
);

/* SCENE 08: Steps of making tea — Chain */
export const S08: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Recipe Order Matters: Step 1 ➔ Step 2 ➔ Step 3"
    nodes={[
      { icon: "🔥", sub: "Water gets hot first", color: C.rose, pill: "STEP 1" },
      { icon: "🍃", sub: "Leaves brew in hot water", color: C.green, pill: "STEP 2" },
      { icon: "🥛", sub: "Sweet milk completes tea", color: C.amber, pill: "STEP 3" },
    ]}
  />
);

/* SCENE 09: What if the order is wrong? — Wrong vs Right Split */
export const S09: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 180, width: 830 }}>
        <Card w={830} h={520} pad={36} ring={active <= 1 ? C.rose : C.border} bg={active <= 1 ? C.tintErrBg : "rgba(255,255,255,0.94)"}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text="❌ WRONG ORDER" color={C.rose} size={26} solid />
            <Pill text={s.steps[0].label} color={C.rose} size={22} />
          </div>
          <div style={{ marginTop: 28, fontSize: 38, fontWeight: 900, color: C.ink }}>
            {s.steps[0].show}
          </div>
          <div style={{ marginTop: 28, padding: "22px 26px", borderRadius: 18, background: "#FFFFFF", border: `2px solid ${C.rose}`, fontSize: 30, fontWeight: 800, color: C.rose }}>
            🥛 Cold water + milk first ➔ Raw, unbrewed leaves!
          </div>
          {active >= 1 && (
            <Reveal at={L[1]} dir="up" style={{ marginTop: 26 }}>
              <div style={{ padding: "20px 24px", borderRadius: 18, background: C.hlBg, border: `2px solid ${C.amber}`, fontSize: 32, fontWeight: 900, color: C.tintErrInk }}>
                ☕❌ {s.steps[1].show}
              </div>
            </Reveal>
          )}
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 970, top: 180, width: 854 }}>
        <Card w={854} h={520} pad={36} ring={active >= 2 ? C.green : C.border} bg={active >= 2 ? C.tintOkBg : "rgba(255,255,255,0.94)"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text="✅ LESSON" color={C.green} size={26} solid />
            <Pill text={s.steps[2].label} color={C.green} size={22} />
          </div>
          <div style={{ fontSize: 64, textAlign: "center" }}>📋 ➔ ✨</div>
          <div style={{ fontSize: 42, fontWeight: 900, color: C.tintOkInk, textAlign: "center", lineHeight: 1.3 }}>
            {s.steps[2].show}
          </div>
          <div style={{ padding: "18px 24px", borderRadius: 16, background: "#FFFFFF", border: `2px solid ${C.green}`, textAlign: "center", fontSize: 28, fontWeight: 800, color: C.ink }}>
            Boil Water ➔ Tea Leaves ➔ Milk &amp; Sugar
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 10: What is a program? */
export const S10: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Core Definition: What is a Computer Program?"
    cards={[
      { icon: "📜", sub: "Exact instructions written for a machine.", color: C.blue },
      { icon: "🤖", sub: "Followed strictly one after another, 1 -> 2 -> 3.", color: C.cyan },
      { icon: "📖", sub: "Same idea as a kitchen recipe, built for computers.", color: C.green },
    ]}
  />
);

/* SCENE 11: Where the recipe picture stops — Human Cook vs Computer */
export const S11: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 185, width: 820 }}>
        <Card w={820} h={505} pad={36} ring={active === 0 ? C.amber : C.cyan} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="👨‍🍳 HUMAN COOK" color={C.cyan} size={26} solid />
            <Pill text={s.steps[0].label} color={C.cyan} size={22} />
          </div>
          <div style={{ fontSize: 78, textAlign: "center" }}>🧑‍🍳💭</div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink, textAlign: "center", lineHeight: 1.3 }}>
            {s.steps[0].show}
          </div>
          <div style={{ padding: "18px 24px", borderRadius: 18, background: C.tintInfoBg, fontSize: 26, fontWeight: 800, color: C.tintInfoInk, textAlign: "center" }}>
            "Add a pinch of salt" — a human understands!
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="right" style={{ left: 960, top: 185, width: 864 }}>
        <Card w={864} h={505} pad={36} ring={active >= 1 ? C.amber : C.blue} bg={active >= 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Pill text="💻 COMPUTER" color={C.blue} size={26} solid />
            <Pill text={s.steps[active >= 2 ? 2 : 1].label} color={C.blue} size={22} />
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.rose, padding: "18px 24px", borderRadius: 18, background: C.tintErrBg, border: `2px solid ${C.rose}` }}>
            🚫 {s.steps[1].show}
          </div>
          {active >= 2 ? (
            <Reveal at={L[2]} dir="scale">
              <div style={{ padding: "22px 26px", borderRadius: 18, background: C.tintOkBg, border: `3px solid ${C.green}`, fontSize: 38, fontWeight: 900, color: C.tintOkInk }}>
                🎯 {s.steps[2].show}
              </div>
            </Reveal>
          ) : (
            <div style={{ fontSize: 28, fontWeight: 700, color: C.sub }}>
              Computers only do literally what is written...
            </div>
          )}
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 12: Example 1 — Calculator App Mockup */
export const S12: React.FC<V1Props> = (p) => (
  <AppShowcaseScene
    {...p}
    mockupTitle="🧮 CALCULATOR APP"
    mockupColor={C.blue}
    renderMockup={(active) => (
      <div style={{ display: "grid", gap: 18 }}>
        <div style={{ padding: "22px 28px", borderRadius: 20, background: "#0F172A", color: "#FFFFFF", fontFamily: MONO, textAlign: "right" }}>
          <div style={{ fontSize: 24, color: "#94A3B8" }}>
            {active === 0 ? "Ready" : active === 1 ? "Input: 5 + 3" : "Result Computed!"}
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, color: active >= 2 ? "#4ADE80" : "#FFFFFF", marginTop: 6 }}>
            {active === 0 ? "0" : active === 1 ? "5 + 3" : "5 + 3 = 8"}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {["7", "8", "9", "+", "4", "5", "6", "-", "1", "2", "3", "="].map((btn) => {
            const hl = (active === 1 && (btn === "5" || btn === "+" || btn === "3")) || (active >= 2 && btn === "=");
            return (
              <div
                key={btn}
                style={{
                  padding: "16px 0",
                  borderRadius: 14,
                  textAlign: "center",
                  fontFamily: MONO,
                  fontSize: 30,
                  fontWeight: 900,
                  background: hl ? C.hlBg : C.surface,
                  border: `2.5px solid ${hl ? C.amber : C.border}`,
                  color: hl ? C.amber : C.ink,
                }}
              >
                {btn}
              </div>
            );
          })}
        </div>
      </div>
    )}
  />
);

/* SCENE 13: Example 2 — Alarm App Mockup */
export const S13: React.FC<V1Props> = (p) => (
  <AppShowcaseScene
    {...p}
    mockupTitle="⏰ ALARM CLOCK APP"
    mockupColor={C.amber}
    renderMockup={(active) => (
      <div style={{ display: "grid", gap: 22, alignContent: "center", height: 390, textAlign: "center" }}>
        <div style={{ fontSize: 82 }}>{active >= 2 ? "🔔🔊" : "⏰"}</div>
        <div
          style={{
            padding: "24px 36px",
            borderRadius: 24,
            background: active >= 2 ? C.hlBg : C.codeBg,
            border: `3px solid ${active >= 2 ? C.amber : C.blue}`,
            fontFamily: MONO,
            fontSize: 66,
            fontWeight: 900,
            color: C.ink,
          }}
        >
          {active === 0 ? "-- : --" : "06:00 AM"}
        </div>
        <Pill
          text={active === 0 ? "Program Waiting" : active === 1 ? "Alarm Set for 6:00 AM" : "6:00 AM Reached ➔ RINGING!"}
          color={active >= 2 ? C.green : C.amber}
          size={24}
          solid={active >= 1}
        />
      </div>
    )}
  />
);

/* SCENE 14: Example 3 — Phone Dialer Mockup */
export const S14: React.FC<V1Props> = (p) => (
  <AppShowcaseScene
    {...p}
    mockupTitle="📞 PHONE DIALER"
    mockupColor={C.green}
    renderMockup={(active) => (
      <div style={{ display: "grid", gap: 18 }}>
        <div style={{ padding: "18px 24px", borderRadius: 18, background: C.codeBg, border: `2px solid ${C.border}`, fontFamily: MONO, fontSize: 38, fontWeight: 900, textAlign: "center", color: C.ink }}>
          {active === 0 ? "Enter Number..." : "98765 43210"}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => (
            <div key={n} style={{ padding: "10px 0", borderRadius: 12, background: C.surface, border: `2px solid ${C.border}`, fontFamily: MONO, fontSize: 26, fontWeight: 800, textAlign: "center" }}>
              {n}
            </div>
          ))}
        </div>
        <div style={{ padding: "14px", borderRadius: 999, textAlign: "center", fontSize: 28, fontWeight: 900, background: active >= 2 ? C.green : C.blue, color: "#FFFFFF" }}>
          {active >= 2 ? "📞 Calling..." : "Call Button"}
        </div>
      </div>
    )}
  />
);

/* SCENE 15: Programs are not only on phones */
export const S15: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Programs run inside everyday machines everywhere"
    cards={[
      { icon: "📱", sub: "Apps on your smartphone are only one place.", color: C.blue },
      { icon: "🏧", sub: "ATMs dispense cash; traffic lights time roads.", color: C.amber },
      { icon: "🧺", sub: "Washing machines follow timed wash steps too.", color: C.green },
    ]}
  />
);

export const S16: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S17: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 18: Recap: program */
export const S18: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 195, width: 1728 }}>
        <Card w={1728} h={495} pad={48} ring={C.cyan} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div>
            <Pill text="🔁 IDEA 1 RECAP · PROGRAM" color={C.cyan} size={28} solid />
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, color: C.ink, lineHeight: 1.2 }}>
            {s.steps[0].show}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr 60px 1fr", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "20px", borderRadius: 20, background: C.tintInfoBg, border: `2.5px solid ${C.blue}`, fontSize: 30, fontWeight: 900, color: C.tintInfoInk }}>1. Exact Steps</div>
            <div style={{ fontSize: 42, fontWeight: 900, color: C.cyan }}>➔</div>
            <div style={{ padding: "20px", borderRadius: 20, background: C.hlBg, border: `2.5px solid ${C.amber}`, fontSize: 30, fontWeight: 900, color: C.tintWarnInk }}>2. Strict Order</div>
            <div style={{ fontSize: 42, fontWeight: 900, color: C.cyan }}>➔</div>
            <div style={{ padding: "20px", borderRadius: 20, background: C.tintOkBg, border: `2.5px solid ${C.green}`, fontSize: 30, fontWeight: 900, color: C.tintOkInk }}>3. Computer Follows</div>
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES = [S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18];
