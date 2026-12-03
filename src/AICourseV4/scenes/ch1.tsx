import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import {
  Card,
  CheckBanner,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  TryItSceneView,
  V4Props,
  sceneMeta,
} from "../ui";

/** S01: Welcome to Video 4 — 4 study pillars + zero-code card */
const S01: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, f, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pillars = [
    { icon: "🧪", label: "Self-Tests", te: "పరీక్షలు", color: C.blue },
    { icon: "📅", label: "Spacing", te: "వ్యవధి", color: C.violet },
    { icon: "📝", label: "Short Notes", te: "చిన్న నోట్స్", color: C.amber },
    { icon: "🗓️", label: "Weekly Plan", te: "వారపు ప్లాన్", color: C.green },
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
            <Pill text="VIDEO 04 · STUDY HABITS" color={C.blue} solid icon="🎯" />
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
              మంచి అలవాట్లతో ప్రతి Video ని శాశ్వతంగా గుర్తుంచుకోండి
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
                <span style={{ fontSize: 30 }}>✅</span>
                <span style={{ fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.tintOkInk }}>
                  {s.steps[2].show}
                </span>
              </div>
            </Reveal>
          </Card>
        </Reveal>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <Reveal at={L[1]} dir="right">
            <Pill text={s.steps[1].show} color={active === 1 ? C.amber : C.blue} solid={active === 1} size={26} icon="✨" />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {pillars.map((p, i) => {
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

/** S02: Why this video — Passive Watching Trap vs Proven Method */
const S02: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cols = [
    { pill: "TIME SAVER", icon: "⏳", emoji: "🗓️✨", te: "నెలల సమయాన్ని ఆదా చేస్తాయి", ring: C.blue, bg: undefined, ink: C.ink },
    { pill: "COMMON TRAP", icon: "⚠️", emoji: "📺💨", te: "చూసి వదిలేస్తే మర్చిపోతాం", ring: C.rose, bg: C.tintErrBg, ink: C.tintErrInk },
    { pill: "OUR GOAL", icon: "🛠️", emoji: "🧠⚙️", te: "నిజంగా పనిచేసే Study Method", ring: C.green, bg: C.tintOkBg, ink: C.tintOkInk },
  ];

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
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 30, flex: 1 }}>
          {cols.map((c, k) => {
            const cur = active === k;
            return (
              <Reveal key={c.pill} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card
                  ring={cur ? C.amber : c.ring}
                  bg={cur ? "rgba(255, 251, 235, 0.98)" : c.bg}
                  pad={34}
                  style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <div>
                    <Pill text={c.pill} color={cur ? C.amber : c.ring} solid icon={c.icon} />
                    <div style={{ fontSize: 64, margin: "24px 0 16px" }}>{c.emoji}</div>
                    <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: c.ink, lineHeight: 1.28 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: FONT,
                      fontSize: 24,
                      fontWeight: 800,
                      color: c.ring,
                      background: cur ? C.hlBg : `${c.ring}14`,
                      padding: "14px 20px",
                      borderRadius: 16,
                    }}
                  >
                    {c.te}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Pop at={L[2]} style={{ marginTop: 18, alignSelf: "center" }}>
          <Pill text="Watch Only ➔ Fades Fast   |   Test + Space ➔ Sticks Long Term" color={C.blue} size={23} />
        </Pop>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH1_SCENES: Record<number, React.FC<V4Props>> = {
  1: S01,
  2: S02,
  3: TryItSceneView,
  4: TryItSceneView,
  5: TryItSceneView,
};
