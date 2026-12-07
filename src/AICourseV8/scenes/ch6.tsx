import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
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
  V8Props,
  sceneMeta,
} from "../ui";

/** S46: Your checklist */
const S46: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FINAL CHECKLIST · మీ మొదటి Programs సిద్ధం!"
    cards={[
      { icon: "🌍", color: C.green, sub: "hello.py run అయి Hello, world! చూపిస్తోంది." },
      { icon: "3️⃣", color: C.blue, sub: "my_first_program.py మూడు lines చూపిస్తోంది." },
      { icon: "🔧", color: C.amber, sub: "నాలుగు common mistakes సరిచేయడం మీకు వచ్చింది." },
    ]}
  />
);

/** S47: Good habits */
const S47: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="THREE GOLDEN HABITS · ఎప్పుడూ గుర్తుంచుకోండి"
    cards={[
      { icon: "💾", color: C.blue, sub: "Run చేసే ముందు ఎప్పుడూ Control S తో save చేయండి." },
      { icon: "📍", color: C.amber, sub: "pwd చూసి సరైన folder నుండే run చేయండి." },
      { icon: "👇", color: C.green, sub: "Error వస్తే ఎప్పుడూ చివరి line ని మొదట చదవండి." },
    ]}
  />
);

/** S48: You finished Phase 0 */
const S48: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="CONGRATULATIONS · Phase 0 పూర్తయింది! 🎉"
    cards={[
      { icon: "🏁", color: C.green, sub: "Videos 1 నుండి 8 వరకు Phase 0 పూర్తిగా సాధించారు!" },
      { icon: "🐍", color: C.blue, sub: "ఇప్పుడు మీరు నిజమైన Python రాసి run చేయగలరు." },
      { icon: "🚀", color: C.violet, sub: "తర్వాత Video 9 తో Phase 1 (Python Core) మొదలవుతుంది." },
    ]}
  />
);

/** S49: How to review this video */
const S49: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="SPACED REVIEW · గుర్తుండిపోవడానికి Review Dates"
    nodes={[
      { icon: "🌅", color: C.blue, sub: "1 రోజు తర్వాత: print & 4 mistakes గుర్తు తెచ్చుకోండి." },
      { icon: "🗓️", color: C.violet, sub: "1 వారం తర్వాత: కొత్త .py file చేసి run చేయండి." },
      { icon: "🏆", color: C.green, sub: "1 నెల తర్వాత: పూర్తిగా స్థిరపరచండి." },
    ]}
  />
);

/** S50: Your next step */
const S50: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="YOUR NEXT STEP · Phase 1 లోకి అడుగు"
    cards={[
      { icon: "💬", color: C.green, sub: "తర్వాత Video 9 లో Python లో text (strings) నేర్చుకుంటాం." },
      { icon: "🔤", color: C.blue, sub: "Strings, quotes & print గురించి step by step చూస్తాం." },
      { icon: "📓", color: C.amber, sub: "మీ notebook మరియు pen సిద్ధంగా ఉంచుకోండి." },
    ]}
  />
);

/** S51: Final recap */
const S51: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cards = [
    { icon: "📄🖨️", sub: ".py file, print(), Run button & terminal, errors", color: C.blue },
    { icon: "👇🔍", sub: "Read last line first, check line number, fix one by one", color: C.rose },
    { icon: "🌿⏳", sub: "You control the pace — no hurry!", color: C.green },
  ];

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 168, width: 1728, height: 550, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 30 }}>
        {cards.map((c, k) => {
          const cur = active === k;
          return (
            <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
              <Card
                ring={cur ? C.amber : c.color}
                bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined}
                pad={36}
                style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center", alignItems: "center" }}
              >
                <Pill text={s.steps[k].label} color={cur ? C.amber : c.color} solid size={22} />
                <div style={{ fontSize: 68 }}>{c.icon}</div>
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink, lineHeight: 1.3 }}>
                  {s.steps[k].show}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: c.color, background: `${c.color}14`, padding: "12px 18px", borderRadius: 14, width: "100%" }}>
                  {c.sub}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S52: Closing teaser — Next Video 9 (Phase 1): Text in Python + మళ్ళీ కలుద్దాం! */
const S52: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const bounce = spring({ frame: Math.max(0, f - L[1]), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 16) * 5;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.35} />
      <StageHeading no="NEXT VIDEO · 09" title={s.title} accent={C.green} right="Phase 1 Starts Next!" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 610, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={L[0]} dir="left" style={{ flex: 1.15 }}>
          <Card ring={C.green} pad={42} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="PHASE 1 · COMING NEXT (VIDEO 9)" color={C.green} solid size={24} icon="🎉" />
            <div style={{ fontFamily: FONT, fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.sub, marginTop: 14, lineHeight: 1.45 }}>
              Phase 0 పూర్తి చేశారు! తర్వాత Video 9 లో Python strings, quotes మరియు text formatting చూద్దాం!
            </div>

            <div
              style={{
                marginTop: 26,
                background: "#0F172A",
                borderRadius: 18,
                padding: "20px 26px",
                border: "2px solid #334155",
                fontFamily: MONO,
                fontSize: 27,
                color: "#F8FAFC",
              }}
            >
              <span style={{ color: "#38BDF8" }}>name</span> = <span style={{ color: "#34D399" }}>"Asha"</span>
              <span style={{ opacity: cursorOn ? 1 : 0, color: C.cyan }}> ▋</span>
              <div style={{ color: "#FBBF24", marginTop: 8, fontSize: 24 }}>Phase 1: Core Python begins!</div>
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="right" style={{ flex: 0.9 }}>
          <Card
            ring={C.amber}
            bg={C.tintWarnBg}
            pad={46}
            style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}
          >
            <div style={{ fontSize: 82, transform: `scale(${0.8 + 0.2 * bounce})` }}>👋✨</div>
            <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 900, color: C.tintWarnInk, lineHeight: 1.2 }}>
              మళ్ళీ కలుద్దాం!
            </div>
            <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.ink }}>
              See you in Video 9!
            </div>
            <Pop at={L[1] + 10}>
              <Pill text="Phase 0 Complete! Phase 1 Next 🚀" color={C.green} solid size={23} />
            </Pop>
          </Card>
        </Reveal>
      </div>
    </>
  );
};

export const CH6_SCENES: Record<number, React.FC<V8Props>> = {
  46: S46,
  47: S47,
  48: S48,
  49: S49,
  50: S50,
  51: S51,
  52: S52,
};
