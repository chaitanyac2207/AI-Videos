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
  V5Props,
  sceneMeta,
} from "../ui";

/** Helper for Problem -> Cause -> Fix 3-column scenes (S43, S45, S46, S47) */
const ProblemFixView: React.FC<V5Props & { problemNo: string; icons: [string, string, string] }> = ({
  idx,
  dur,
  speechFrames,
  problemNo,
  icons,
}) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const roles = [
    { tag: "SYMPTOM", col: C.rose, bg: C.tintErrBg },
    { tag: "CAUSE", col: C.amber, bg: C.tintWarnBg },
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

const S43: React.FC<V5Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 1 OF 5" icons={["❌", "🔍", "🪟"]} />;
const S45: React.FC<V5Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 3 OF 5" icons={["🔎", "🕰️", "✨"]} />;
const S46: React.FC<V5Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 4 OF 5" icons={["🔢", "⚙️", "🎯"]} />;
const S47: React.FC<V5Props> = (p) => <ProblemFixView {...p} problemNo="PROBLEM 5 OF 5" icons={["⛔", "📦", "⬆️"]} />;

/** S44: Problem 2: a Store shortcut */
const S44: React.FC<V5Props> = (p) => (
  <StepChainScene
    {...p}
    banner="PROBLEM 2 OF 5 · Windows Store Python Shortcut"
    nodes={[
      { icon: "🛍️", color: C.amber, sub: "Windows లో python కి Store shortcut ముందే ఉండొచ్చు." },
      { icon: "⚙️", color: C.blue, sub: "Settings ➔ Manage app execution aliases వెతకండి." },
      { icon: "🎚️", color: C.green, sub: "Block చేస్తే python shortcut off చేయండి (లేదా Claude ని అడగండి)." },
    ]}
  />
);

/** S48: Install safely */
const S48: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="SECURITY & SAFETY RULES · సురక్షితంగా Install చేయండి"
    cards={[
      { icon: "🏛️", color: C.green, sub: "కేవలం python.org లేదా Microsoft Store మాత్రమే వాడండి." },
      { icon: "☣️", color: C.rose, sub: "Cracked లేదా తెలియని third-party installers అస్సలు వద్దు." },
      { icon: "🔐", color: C.amber, sub: "Help అడిగేటప్పుడు passwords, keys, private data share చేయకండి." },
    ]}
  />
);

/** S51: Your checklist */
const S51: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FINAL SETUP CHECKLIST · అన్నీ సరిగా ఉన్నాయా?"
    cards={[
      { icon: "✅", color: C.green, sub: "3.14.2 లేదా అంతకంటే కొత్తది (లేదా 3.13) కనిపించాలి." },
      { icon: "🚫", color: C.rose, sub: "సరిగ్గా 3.14.1 మాత్రం ఉండకూడదు." },
      { icon: "📓", color: C.blue, sub: "వచ్చిన version number మీ notebook లో రాశారు." },
    ]}
  />
);

/** S52: How to review this video */
const S52: React.FC<V5Props> = (p) => (
  <StepChainScene
    {...p}
    banner="SPACED REVIEW · గుర్తుండిపోవడానికి Review Dates"
    nodes={[
      { icon: "🌅", color: C.blue, sub: "1 రోజు తర్వాత: setup steps గుర్తు తెచ్చుకోండి." },
      { icon: "🗓️", color: C.violet, sub: "1 వారం తర్వాత: commands మళ్లీ test చేయండి." },
      { icon: "🏆", color: C.green, sub: "1 నెల తర్వాత: పూర్తిగా స్థిరపరచండి." },
    ]}
  />
);

/** S53: Your next step — Video 6: Install VS Code */
const S53: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="YOUR NEXT STEP · తదుపరి అడుగు"
    cards={[
      { icon: "🧩", color: C.blue, sub: "తర్వాత Video 6 లో VS Code install చేస్తాం." },
      { icon: "💻", color: C.green, sub: "మీరు Python code రాసే ముఖ్యమైన editor ఇదే." },
      { icon: "📓", color: C.amber, sub: "మీ notebook మరియు pen సిద్ధంగా ఉంచుకోండి." },
    ]}
  />
);

/** S54: Final recap */
const S54: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cards = [
    { icon: "🐍💻", sub: "Interpreter, version rule, terminal & OS install", color: C.blue },
    { icon: "🎯🚫", sub: "Use 3.14.2+ (or 3.13) · Avoid 3.14.1", color: C.green },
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

/** S55: Closing teaser — Next Video 6: Install VS Code + మళ్ళీ కలుద్దాం! */
const S55: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const bounce = spring({ frame: Math.max(0, f - L[1]), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 16) * 5;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.35} />
      <StageHeading no="NEXT VIDEO · 06" title={s.title} accent={C.green} right="Phase 0 · Editor Setup" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 610, display: "flex", gap: 36, alignItems: "center" }}>
        <Reveal at={L[0]} dir="left" style={{ flex: 1.15 }}>
          <Card ring={C.green} pad={42} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="COMING NEXT · VIDEO 6" color={C.green} solid size={24} icon="🧩" />
            <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.sub, marginTop: 14, lineHeight: 1.45 }}>
              VS Code ని download చేసి, Python extension తో మన coding workspace ని step-by-step సిద్ధం చేద్దాం!
            </div>

            <div
              style={{
                marginTop: 26,
                background: "#0F172A",
                borderRadius: 18,
                padding: "20px 26px",
                border: "2px solid #334155",
                fontFamily: MONO,
                fontSize: 28,
                color: "#F8FAFC",
              }}
            >
              <span style={{ color: "#34D399" }}>&gt; </span>
              <span>code --version</span>
              <span style={{ opacity: cursorOn ? 1 : 0, color: C.cyan }}> ▋</span>
              <div style={{ color: "#38BDF8", marginTop: 8, fontSize: 24 }}>Visual Studio Code ✓ Ready!</div>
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
              See you in Video 6!
            </div>
            <Pop at={L[1] + 10}>
              <Pill text="Python ready! VS Code next 🚀" color={C.green} solid size={23} />
            </Pop>
          </Card>
        </Reveal>
      </div>
    </>
  );
};

export const CH6_SCENES: Record<number, React.FC<V5Props>> = {
  43: S43,
  44: S44,
  45: S45,
  46: S46,
  47: S47,
  48: S48,
  49: TryItSceneView,
  50: TryItSceneView,
  51: S51,
  52: S52,
  53: S53,
  54: S54,
  55: S55,
};
