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
  V4Props,
  sceneMeta,
} from "../ui";

/** S40: Your routine in one picture */
const S40: React.FC<V4Props> = (p) => (
  <StepChainScene
    {...p}
    banner="YOUR STUDY ROUTINE · ఈ మూడు దశలు చాలు"
    nodes={[
      { icon: "🎯", color: C.blue, sub: "పూర్తి ఏకాగ్రతతో video ఒకసారి చూడండి." },
      { icon: "🧪", color: C.amber, sub: "అయిన వెంటనే close చేసి self-test చేయండి." },
      { icon: "🗓️", color: C.green, sub: "Day 1, Day 7, Day 30 లలో 10-min review చేయండి." },
    ]}
  />
);

/** S41: Three things to do today */
const S41: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="TODAY'S 3 TASKS · ఈ రోజే మొదలుపెట్టండి"
    cards={[
      { icon: "🎯", color: C.blue, sub: "మీ target role మరియు వారానికి కేటాయించే hours రాయండి." },
      { icon: "📓", color: C.amber, sub: "Notebook లో one-page notes మరియు error log ready చేయండి." },
      { icon: "📅", color: C.green, sub: "ఈ Video 4 కోసం Day 1, Day 7, Day 30 dates నోట్ చేయండి." },
    ]}
  />
);

/** S42: A 12-week view — Roadmap Estimate Dashboard */
const S42: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Rough Estimates @ 10 hrs/week" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 30, flex: 1 }}>
          <Reveal at={L[0]} dir="left" style={{ display: "flex" }}>
            <Card ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? "rgba(255, 251, 235, 0.98)" : undefined} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <Pill text="PHASE 0 · 8 VIDEOS" color={C.blue} solid size={23} icon="🧭" />
                <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 900, color: C.ink, marginTop: 22 }}>
                  {s.steps[0].show}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.sub, marginTop: 12 }}>
                  Foundations, AI basics, Python setup &amp; terminal readiness
                </div>
              </div>
              <div style={{ background: C.tintInfoBg, borderRadius: 16, padding: "16px 20px", fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.blue }}>
                8 Videos · సుమారు 2 నుండి 3 వారాలు
              </div>
            </Card>
          </Reveal>

          <Reveal at={L[1]} dir="right" style={{ display: "flex" }}>
            <Card ring={active === 1 ? C.amber : C.green} bg={active === 1 ? "rgba(255, 251, 235, 0.98)" : undefined} pad={36} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <Pill text="PHASE 1 · 43 VIDEOS" color={C.green} solid size={23} icon="🐍" />
                <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 900, color: C.ink, marginTop: 22 }}>
                  {s.steps[1].show}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.sub, marginTop: 12 }}>
                  Core Python, data handling, mini-projects &amp; real practice
                </div>
              </div>
              <div style={{ background: C.tintOkBg, borderRadius: 16, padding: "16px 20px", fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.green }}>
                43 Videos · సుమారు 12 వారాలు (అంచనా)
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal at={L[2]} dir="up">
          <Card ring={active === 2 ? C.amber : C.cyan} bg={C.tintInfoBg} pad={24} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT, fontSize: 31, fontWeight: 900, color: C.ink }}>
              ⚠️ {s.steps[2].show}
            </span>
            <Pill text="Rough Planning Guide Only" color={C.cyan} solid size={22} />
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S43: Your next step — Prerequisites Checklist for Video 5 */
const S43: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const items = [
    { icon: "🐍", te: "Video 5 లో Python install చేసి version check చేస్తాం", col: C.green },
    { icon: "🌐💻", te: "Internet ఉన్న computer & install permission సిద్ధంగా ఉంచండి", col: C.blue },
    { icon: "📓✏️", te: "మీ notebook మరియు error log పక్కన పెట్టుకోండి", col: C.amber },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Ready for Hands-On Setup" />

      <div style={{ position: "absolute", left: 96, top: 168, width: 1728, height: 548, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
        {items.map((it, k) => {
          const cur = active === k;
          return (
            <Reveal key={k} at={L[k]} dir="up" style={{ flex: 1, display: "flex" }}>
              <Card
                ring={cur ? C.amber : it.col}
                bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined}
                pad={28}
                style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <div style={{ width: 76, height: 76, borderRadius: 20, background: `${it.col}18`, border: `2px solid ${it.col}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>
                    {it.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink }}>
                      {s.steps[k].show}
                    </div>
                    <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: it.col, marginTop: 4 }}>
                      {it.te}
                    </div>
                  </div>
                </div>
                <Pill text={s.steps[k].label} color={cur ? C.amber : it.col} solid={cur} size={22} />
              </Card>
            </Reveal>
          );
        })}
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S44: Final recap */
const S44: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cards = [
    { icon: "🧪📅", sub: "Test yourself & review on Day 1, 7, 30", color: C.blue },
    { icon: "📝📒", sub: "Keep short 1-page notes & an error log", color: C.amber },
    { icon: "🚶✨", sub: "No rush — you control your weekly pace", color: C.green },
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
                <div style={{ fontSize: 70 }}>{c.icon}</div>
                <div style={{ fontFamily: FONT, fontSize: 35, fontWeight: 900, color: C.ink, lineHeight: 1.3 }}>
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

/** S45: Closing teaser — Next Video 5: Install Python & Check the Version + మళ్ళీ కలుద్దాం! */
const S45: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const bounce = spring({ frame: Math.max(0, f - L[1]), fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 16) * 5;
  const cursorOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.35} />
      <StageHeading no="NEXT VIDEO · 05" title={s.title} accent={C.green} right="Phase 0 · Setup Next" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 610, display: "flex", gap: 36, alignItems: "center" }}>
        {/* Left Card: Next Video Preview */}
        <Reveal at={L[0]} dir="left" style={{ flex: 1.15 }}>
          <Card ring={C.green} pad={42} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="COMING NEXT · VIDEO 5" color={C.green} solid size={24} icon="🐍" />
            <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.18, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.sub, marginTop: 14, lineHeight: 1.45 }}>
              Python ని step-by-step install చేసి, మీ computer లో సొంతంగా command run చేసి check చేస్తాం!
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
              <span>python --version</span>
              <span style={{ opacity: cursorOn ? 1 : 0, color: C.cyan }}> ▋</span>
              <div style={{ color: "#38BDF8", marginTop: 8, fontSize: 24 }}>Python 3.x.x ✓ Ready!</div>
            </div>
          </Card>
        </Reveal>

        {/* Right Card: Warm Telugu Sign-Off */}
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
              See you in Video 5!
            </div>
            <Pop at={L[1] + 10}>
              <Pill text="You control your pace — See you next! 🚀" color={C.green} solid size={23} />
            </Pop>
          </Card>
        </Reveal>
      </div>
    </>
  );
};

export const CH6_SCENES: Record<number, React.FC<V4Props>> = {
  40: S40,
  41: S41,
  42: S42,
  43: S43,
  44: S44,
  45: S45,
};
