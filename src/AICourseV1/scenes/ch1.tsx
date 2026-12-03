import React from "react";
import { C } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V1Props, sceneMeta } from "../ui";

/* SCENE 01: Welcome — Hero Title + 4 Ideas + Zero Code Showcase */
export const S01: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const ideas = [
    { icon: "💻", label: "1. Program", c: C.blue },
    { icon: "🔄", label: "2. Input & Output", c: C.cyan },
    { icon: "📄", label: "3. File", c: C.violet },
    { icon: "📁", label: "4. Folder", c: C.amber },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? "rgba(255,251,235,0.98)" : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ fontSize: 68 }}>🚀</div>
              <div>
                <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
                <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 8 }}>{s.steps[0].show}</div>
              </div>
            </div>
            <Pill text="Phase 0 · Beginner Friendly" color={C.cyan} size={26} />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="up" style={{ left: 96, top: 365, width: 1120 }}>
        <Card w={1120} h={345} pad={30} ring={active === 1 ? C.amber : C.cyan} bg={active === 1 ? "rgba(255,251,235,0.98)" : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>🧭 {s.steps[1].show}</div>
            <Pill text={s.steps[1].label} color={active === 1 ? C.amber : C.cyan} size={22} solid={active === 1} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {ideas.map((it) => (
              <div key={it.label} style={{ padding: "18px 22px", borderRadius: 18, background: `${it.c}12`, border: `2px solid ${it.c}44`, display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 38 }}>{it.icon}</span>
                <span style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{it.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[2]} dir="right" style={{ left: 1246, top: 365, width: 578 }}>
        <Card w={578} h={345} pad={32} ring={active === 2 ? C.amber : C.green} bg={active === 2 ? "rgba(255,251,235,0.98)" : C.tintOkBg} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 64 }}>🌿</div>
            <Pill text={s.steps[2].label} color={active === 2 ? C.amber : C.green} size={22} solid />
          </div>
          <div style={{ fontSize: 36, fontWeight: 900, color: C.tintOkInk, lineHeight: 1.3 }}>
            {s.steps[2].show}
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>
            Only this video + your notebook &amp; pen!
          </div>
        </Card>
      </Reveal>
      <Sfx name="pop" at={L[1]} vol={0.3} />
      <Sfx name="pop" at={L[2]} vol={0.3} />
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 02: Why start here? — Phone Apps ➔ AI Engine ➔ Programs First */
export const S02: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Why learn programs before AI?"
    nodes={[
      { icon: "📱", sub: "Camera, Music, Calculator, WhatsApp", color: C.blue },
      { icon: "🤖", sub: "AI runs on computer programs", color: C.violet },
      { icon: "🧱", sub: "Build a rock-solid foundation first", color: C.green },
    ]}
  />
);

export const S03: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S04: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S05: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 06: How to use this video */
export const S06: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Your calm learning rules — pace is yours"
    cards={[
      { icon: "👆", sub: "Move ahead only when clear — no rush.", color: C.blue },
      { icon: "⏳", sub: "Zero countdowns. Think quietly at your own pace.", color: C.amber },
      { icon: "🔁", sub: "Watch any explanation again as often as needed.", color: C.green },
    ]}
  />
);

export const CH1_SCENES = [S01, S02, S03, S04, S05, S06];
