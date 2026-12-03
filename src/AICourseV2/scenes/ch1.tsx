import React from "react";
import { C } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, TryItSceneView, V2Props, sceneMeta } from "../ui";

/* SCENE 01: Welcome — Hero Card + 4-Word Grid + Zero Code */
export const S01: React.FC<V2Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const words = [
    { icon: "🤖", label: "1. AI", c: C.blue },
    { icon: "📊", label: "2. Machine Learning", c: C.cyan },
    { icon: "🕸️", label: "3. Deep Learning", c: C.violet },
    { icon: "✨", label: "4. Generative AI", c: C.amber },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 165, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? "rgba(255,251,235,0.98)" : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ fontSize: 68 }}>🧠</div>
              <div>
                <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
                <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 8 }}>{s.steps[0].show}</div>
              </div>
            </div>
            <Pill text="Phase 0 · Simple Words" color={C.cyan} size={26} />
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[1]} dir="up" style={{ left: 96, top: 365, width: 1120 }}>
        <Card w={1120} h={345} pad={30} ring={active === 1 ? C.amber : C.cyan} bg={active === 1 ? "rgba(255,251,235,0.98)" : "rgba(255,255,255,0.96)"}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>🧭 {s.steps[1].show}</div>
            <Pill text={s.steps[1].label} color={active === 1 ? C.amber : C.cyan} size={22} solid={active === 1} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {words.map((it) => (
              <div key={it.label} style={{ padding: "18px 22px", borderRadius: 18, background: `${it.c}12`, border: `2px solid ${it.c}44`, display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 36 }}>{it.icon}</span>
                <span style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>{it.label}</span>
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
            Clear ideas first — zero code &amp; zero setup!
          </div>
        </Card>
      </Reveal>
      <Sfx name="pop" at={L[1]} vol={0.3} />
      <Sfx name="pop" at={L[2]} vol={0.3} />
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S02: React.FC<V2Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Making AI buzzwords simple, honest & separate"
    cards={[
      { icon: "📰", sub: "Phones, jobs, news & headlines everywhere.", color: C.blue },
      { icon: "🔀", sub: "AI, ML & Deep Learning are not the exact same thing!", color: C.amber },
      { icon: "🔍", sub: "Clean mental picture, one small step at a time.", color: C.green },
    ]}
  />
);

export const S03: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S04: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;
export const S05: React.FC<V2Props> = (p) => <TryItSceneView {...p} />;

export const CH1_SCENES = [S01, S02, S03, S04, S05];
