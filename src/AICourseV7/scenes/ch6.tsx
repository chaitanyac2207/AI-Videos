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
  TryItSceneView,
  V7Props,
  sceneMeta,
} from "../ui";

/** Helper for Problem -> Cause -> Fix 3-column scenes (S38..S42) */
const ProblemFixView: React.FC<V7Props & { problemNo: string; icons: [string, string, string] }> = ({
  idx,
  dur,
  speechFrames,
  problemNo,
  icons,
}) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const roles = [
    { tag: "SYMPTOM", col: C.rose, bg: C.tintErrBg },
    { tag: "CAUSE / NOTE", col: C.amber, bg: C.tintWarnBg },
    { tag: "FIX", col: C.green, bg: C.tintOkBg },
  ];
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={problemNo} />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 550, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        {[0, 1, 2].map((k) => {
          const cur = active === k;
          const r = roles[k];
          return (
            <Reveal key={r.tag} at={L[k]} dir="up" style={{ display: "flex" }}>
              <Card
                ring={cur ? C.amber : r.col}
                bg={cur ? "rgba(255, 251, 235, 0.98)" : r.bg}
                pad={34}
                style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Pill text={r.tag} color={cur ? C.amber : r.col} solid size={22} />
                  <span style={{ fontSize: 48 }}>{icons[k]}</span>
                </div>
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink, lineHeight: 1.3 }}>
                  {s.steps[k].show}
                </div>
                <Pill text={s.steps[k].label} color={r.col} size={20} />
              </Card>
            </Reveal>
          );
        })}
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

const S38: React.FC<V7Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 1 OF 5" icons={["❌", "✍️", "🔍"]} />;
const S39: React.FC<V7Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 2 OF 5" icons={["📁", "😌", "➡️"]} />;
const S40: React.FC<V7Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 3 OF 5" icons={["✌️", "✂️", "➖"]} />;
const S41: React.FC<V7Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 4 OF 5" icons={["🔎", "🧭", "✅"]} />;
const S42: React.FC<V7Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 5 OF 5" icons={["⛔", "␣", "⌨️"]} />;

/** S43: Safety: do not type unknown commands */
const S43: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="TERMINAL SAFETY · అర్థం కాని Commands వద్దే వద్దు"
    cards={[
      { icon: "🛑", color: C.rose, sub: "మీకు అర్థం కాని ఏ command ని type చేయకండి." },
      { icon: "🗑️", color: C.amber, sub: "కొన్ని commands మీ files ని మార్చగలవు లేదా delete చేయగలవు." },
      { icon: "🛡️", color: C.green, sub: "ఎప్పుడూ ముందుగా నమ్మకమైన source ని అడిగి తెలుసుకోండి." },
    ]}
  />
);

/** S46: Your checklist */
const S46: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FINAL CHECKLIST · అన్నీ వచ్చాయా?"
    cards={[
      { icon: "5️⃣", color: C.blue, sub: "pwd, ls, mkdir, cd, cd .. అనే 5 commands వచ్చాయి." },
      { icon: "📁", color: C.amber, sub: "AI-Engineer-Course & video-07-terminal తయారు చేశారు." },
      { icon: "✅", color: C.green, sub: "VS Code terminal లో pwd సరిగ్గా అదే folder చూపిస్తోంది." },
    ]}
  />
);

/** S47: How to review this video */
const S47: React.FC<V7Props> = (p) => (
  <StepChainScene
    {...p}
    banner="SPACED REVIEW · గుర్తుండిపోవడానికి Review Dates"
    nodes={[
      { icon: "🌅", color: C.blue, sub: "1 రోజు తర్వాత: 5 commands గుర్తు తెచ్చుకోండి." },
      { icon: "🗓️", color: C.violet, sub: "1 వారం తర్వాత: test folder చేసి delete లేకుండా navigate చేయండి." },
      { icon: "🏆", color: C.green, sub: "1 నెల తర్వాత: పూర్తిగా స్థిరపరచండి." },
    ]}
  />
);

/** S48: Your next step */
const S48: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="YOUR NEXT STEP · తదుపరి అడుగు"
    cards={[
      { icon: "🐍", color: C.green, sub: "తర్వాత Video 8 లో మీ మొదటి Python program రాస్తారు." },
      { icon: "▶️", color: C.blue, sub: "print, file run చేయడం, error చదవడం నేర్చుకుంటారు." },
      { icon: "📓", color: C.amber, sub: "మీ notebook మరియు pen సిద్ధంగా ఉంచుకోండి." },
    ]}
  />
);

/** S49: Final recap */
const S49: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cards = [
    { icon: "📂🔍", sub: "Current folder, pwd & ls, mkdir & cd, cd ..", color: C.blue },
    { icon: "🧭✅", sub: "Always check pwd before making folders or files", color: C.green },
    { icon: "🌿⏳", sub: "You control the pace — no rush!", color: C.amber },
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

/** S50: Closing teaser — Next Video 8: Your First Python Program + మళ్ళీ కలుద్దాం! */
const S50: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const bounce = spring({ frame: Math.max(0, f - L[1]), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 16) * 5;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.35} />
      <StageHeading no="NEXT VIDEO · 08" title={s.title} accent={C.green} right="Phase 1 · First Code Next" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 610, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={L[0]} dir="left" style={{ flex: 1.15 }}>
          <Card ring={C.green} pad={42} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="COMING NEXT · VIDEO 8" color={C.green} solid size={24} icon="🐍" />
            <div style={{ fontFamily: FONT, fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.sub, marginTop: 14, lineHeight: 1.45 }}>
              మొదటిసారి మీరే సొంతంగా Python program రాసి, terminal లో run చేసి output మరియు errors చదవడం చూద్దాం!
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
              <span style={{ color: "#FBBF24" }}>print</span>
              <span>(</span>
              <span style={{ color: "#34D399" }}>"Hello, AI World!"</span>
              <span>)</span>
              <span style={{ opacity: cursorOn ? 1 : 0, color: C.cyan }}> ▋</span>
              <div style={{ color: "#38BDF8", marginTop: 8, fontSize: 24 }}>Real Python starts next!</div>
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
              See you in Video 8!
            </div>
            <Pop at={L[1] + 10}>
              <Pill text="Terminal ready! First Python next 🚀" color={C.green} solid size={23} />
            </Pop>
          </Card>
        </Reveal>
      </div>
    </>
  );
};

export const CH6_SCENES: Record<number, React.FC<V7Props>> = {
  38: S38,
  39: S39,
  40: S40,
  41: S41,
  42: S42,
  43: S43,
  44: TryItSceneView,
  45: TryItSceneView,
  46: S46,
  47: S47,
  48: S48,
  49: S49,
  50: S50,
};
