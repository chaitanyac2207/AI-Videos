import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  TryItSceneView,
  V5Props,
  sceneMeta,
} from "../ui";

/** S01: Welcome to Video 5 — 4 ideas grid + unhurried setup badge */
const S01: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const ideas = [
    { icon: "🐍", label: "Python", te: "అంటే ఏమిటి", color: C.blue },
    { icon: "🏷️", label: "Version", te: "ఏ version వాడాలి", color: C.cyan },
    { icon: "💻", label: "Terminal", te: "ఎలా open చేయాలి", color: C.violet },
    { icon: "⚙️", label: "Install", te: "ఎలా install చేయాలి", color: C.green },
  ];
  const floatY = Math.sin(frame / 18) * 5;

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 158,
          width: 1728,
          height: 565,
          display: "flex",
          gap: 36,
          alignItems: "center",
        }}
      >
        <Reveal at={L[0]} dir="left" style={{ flex: 1.05 }}>
          <Card ring={active === 0 ? C.amber : C.blue} pad={38} style={{ transform: `translateY(${floatY}px)` }}>
            <Pill text="VIDEO 05 · HANDS-ON SETUP" color={C.blue} solid icon="🐍" />
            <div
              style={{
                fontFamily: FONT,
                fontSize: 54,
                fontWeight: 900,
                color: C.ink,
                lineHeight: 1.15,
                marginTop: 20,
                letterSpacing: -1,
              }}
            >
              {s.steps[0].show}
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 28,
                fontWeight: 700,
                color: C.sub,
                marginTop: 14,
                lineHeight: 1.42,
              }}
            >
              Windows, macOS లేదా Linux లో Python ని జాగ్రత్తగా install చేసి check చేద్దాం
            </div>

            <Reveal at={L[2]} dir="up" style={{ marginTop: 24 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  background: C.tintOkBg,
                  border: `2.5px solid ${C.green}`,
                  borderRadius: 18,
                  padding: "14px 24px",
                }}
              >
                <span style={{ fontSize: 30 }}>🌿</span>
                <span style={{ fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.tintOkInk }}>
                  {s.steps[2].show}
                </span>
              </div>
            </Reveal>
          </Card>
        </Reveal>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <Reveal at={L[1]} dir="right">
            <Pill text={s.steps[1].show} color={active === 1 ? C.amber : C.blue} solid={active === 1} size={25} icon="✨" />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {ideas.map((p, i) => {
              const st = L[1] + i * 7;
              const sc = spring({ frame: Math.max(0, f - st), fps, config: { damping: 14, stiffness: 150 } });
              const op = interpolate(f, [st, st + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div key={p.label} style={{ opacity: op, transform: `scale(${0.86 + 0.14 * sc})` }}>
                  <Card ring={p.color} pad={24} h={195} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: `${p.color}18`,
                        border: `2px solid ${p.color}44`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 30,
                      }}
                    >
                      {p.icon}
                    </div>
                    <div>
                      <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.ink }}>
                        {p.label}
                      </div>
                      <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: p.color, marginTop: 2 }}>
                        {p.te}
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S02: Why this video */
const S02: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHY CAREFUL SETUP MATTERS · ఒక్కసారి సరిగ్గా చేస్తే చాలు"
    cards={[
      { icon: "🐍", color: C.blue, sub: "ఈ course మొత్తం కోసం మనం ఉపయోగించే ప్రధాన tool Python." },
      { icon: "🛠️", color: C.amber, sub: "తొందరపడకుండా ఒక్కసారి జాగ్రత్తగా install చేద్దాం." },
      { icon: "⏳", color: C.green, sub: "Setup సరిగ్గా ఉంటే తర్వాత వచ్చే చాలా errors తప్పిపోతాయి." },
    ]}
  />
);

export const CH1_SCENES: Record<number, React.FC<V5Props>> = {
  1: S01,
  2: S02,
  3: TryItSceneView,
  4: TryItSceneView,
  5: TryItSceneView,
};
