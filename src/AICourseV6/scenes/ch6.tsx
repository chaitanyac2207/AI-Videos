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
  V6Props,
  sceneMeta,
} from "../ui";

/** S40: Open your course folder */
const S40: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="COURSE FOLDER · AI-Engineer-Course"
    nodes={[
      { icon: "📁", color: C.blue, sub: "Documents లో AI-Engineer-Course folder create చేయండి." },
      { icon: "📂", color: C.green, sub: "VS Code లో File ➔ Open Folder క్లిక్ చేయండి." },
      { icon: "✅", color: C.amber, sub: "ఆ folder ని ఎంచుకొని open చేయండి." },
    ]}
  />
);

/** S41: Do you trust this folder? */
const S41: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WORKSPACE TRUST · ఎవరి Folder ని నమ్మాలి?"
    cards={[
      { icon: "❓", color: C.amber, sub: "VS Code 'Do you trust the authors?' అని అడగొచ్చు." },
      { icon: "👍", color: C.green, sub: "మీరు సొంతంగా చేసిన folder కి Yes, I trust నొక్కండి." },
      { icon: "🚫", color: C.rose, sub: "తెలియని వాళ్ల folder ని ఎప్పుడూ trust చేయకండి." },
    ]}
  />
);

/** Helper for Problem -> Cause -> Fix 3-column scenes (S42, S43, S44) */
const ProblemFixView: React.FC<V6Props & { problemNo: string; icons: [string, string, string] }> = ({
  idx,
  dur,
  speechFrames,
  problemNo,
  icons,
}) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const roles = [
    { tag: "SYMPTOM", col: C.rose, bg: C.tintErrBg },
    { tag: "CHECK / CAUSE", col: C.amber, bg: C.tintWarnBg },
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

const S42: React.FC<V6Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 1 OF 3" icons={["🔍", "✍️", "🔄"]} />;
const S43: React.FC<V6Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 2 OF 3" icons={["📭", "🐍", "🔁"]} />;
const S44: React.FC<V6Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 3 OF 3" icons={["⚠️", "🎛️", "✅"]} />;

/** S45: Install safely */
const S45: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="SECURITY & SAFETY · సురక్షితంగా ఉండండి"
    cards={[
      { icon: "🏛️", color: C.green, sub: "కేవలం code.visualstudio.com నుండి మాత్రమే download చేయండి." },
      { icon: "🧩", color: C.blue, sub: "నమ్మకమైన publishers తయారు చేసిన extensions మాత్రమే వేయండి." },
      { icon: "🔐", color: C.rose, sub: "Help అడిగేటప్పుడు passwords లేదా private data share చేయకండి." },
    ]}
  />
);

/** S48: Your checklist */
const S48: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FINAL SETUP CHECKLIST · అన్నీ సిద్ధంగా ఉన్నాయా?"
    cards={[
      { icon: "💻", color: C.blue, sub: "మీ computer లో VS Code సరిగ్గా open అవుతోంది." },
      { icon: "☀️", color: C.amber, sub: "Light Modern theme మరియు readable text size సిద్ధం." },
      { icon: "🐍", color: C.green, sub: "Python extension + interpreter (3.14.2+) సిద్ధంగా ఉన్నాయి." },
    ]}
  />
);

/** S49: How to review this video */
const S49: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="SPACED REVIEW · గుర్తుండిపోవడానికి Review Dates"
    nodes={[
      { icon: "🌅", color: C.blue, sub: "1 రోజు తర్వాత: VS Code భాగాలు గుర్తు తెచ్చుకోండి." },
      { icon: "🗓️", color: C.violet, sub: "1 వారం తర్వాత: shortcuts మళ్లీ check చేయండి." },
      { icon: "🏆", color: C.green, sub: "1 నెల తర్వాత: పూర్తిగా స్థిరపరచండి." },
    ]}
  />
);

/** S50: Your next step */
const S50: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="YOUR NEXT STEP · తదుపరి అడుగు"
    cards={[
      { icon: "⌨️", color: C.blue, sub: "తర్వాత Video 7 లో terminal పూర్తిగా నేర్చుకుంటాం." },
      { icon: "5️⃣", color: C.green, sub: "ఐదు ముఖ్యమైన commands తో project folder నడుపుతాం." },
      { icon: "📓", color: C.amber, sub: "మీ notebook మరియు pen సిద్ధంగా ఉంచుకోండి." },
    ]}
  />
);

/** S51: Final recap */
const S51: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cards = [
    { icon: "📝🎨", sub: "Editor, install, Light Modern look & Python extension", color: C.blue },
    { icon: "🔗🐍", sub: "VS Code + Extension + Interpreter work together", color: C.green },
    { icon: "🌿⏳", sub: "You control the pace — no hurry!", color: C.amber },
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

/** S52: Closing teaser — Next Video 7: The Terminal & Five Essential Commands + మళ్ళీ కలుద్దాం! */
const S52: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const bounce = spring({ frame: Math.max(0, f - L[1]), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 16) * 5;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.35} />
      <StageHeading no="NEXT VIDEO · 07" title={s.title} accent={C.green} right="Phase 0 · Terminal Next" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 610, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={L[0]} dir="left" style={{ flex: 1.15 }}>
          <Card ring={C.green} pad={42} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="COMING NEXT · VIDEO 7" color={C.green} solid size={24} icon="💻" />
            <div style={{ fontFamily: FONT, fontSize: 46, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.sub, marginTop: 14, lineHeight: 1.45 }}>
              Terminal లో 5 ముఖ్యమైన commands నేర్చుకొని, మీ AI-Engineer-Course project folder ని నడపడం చూద్దాం!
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
              <span style={{ color: "#34D399" }}>&gt; </span>
              <span>pwd  |  ls  |  cd  |  mkdir</span>
              <span style={{ opacity: cursorOn ? 1 : 0, color: C.cyan }}> ▋</span>
              <div style={{ color: "#38BDF8", marginTop: 8, fontSize: 24 }}>Terminal confidence unlocked!</div>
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
              See you in Video 7!
            </div>
            <Pop at={L[1] + 10}>
              <Pill text="VS Code ready! Terminal next 🚀" color={C.green} solid size={23} />
            </Pop>
          </Card>
        </Reveal>
      </div>
    </>
  );
};

export const CH6_SCENES: Record<number, React.FC<V6Props>> = {
  40: S40,
  41: S41,
  42: S42,
  43: S43,
  44: S44,
  45: S45,
  46: TryItSceneView,
  47: TryItSceneView,
  48: S48,
  49: S49,
  50: S50,
  51: S51,
  52: S52,
};
