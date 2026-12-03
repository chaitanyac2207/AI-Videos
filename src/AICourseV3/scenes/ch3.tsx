import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, TryItSceneView, V3Props, sceneMeta } from "../ui";

export const S16: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Idea 2: Foundational Skills Asked Everywhere"
    cards={[
      { icon: "🐍", sub: "Used across data, ML & AI apps.", color: C.blue },
      { icon: "🗄️", sub: "Query tables cleanly inside company databases.", color: C.cyan },
      { icon: "📋", sub: "Appear in almost every entry-level job posting.", color: C.green },
    ]}
  />
);

export const S17: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="AI & ML Skills Asked Alongside Code"
    cards={[
      { icon: "📊", sub: "Training, evaluating & avoiding overfitting.", color: C.violet },
      { icon: "💬", sub: "Connecting chatbots, search & company tools.", color: C.blue },
      { icon: "🧪", sub: "Checking accuracy, bugs & AI mistakes.", color: C.amber },
    ]}
  />
);

/* SCENE 18: Fact 1 — Python in US postings KPI Dashboard */
export const S18: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="up" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : C.tintInfoBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
            <div style={{ fontSize: 72 }}>🐍 #1</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="up" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text={s.steps[1].label} color={C.green} size={22} solid />
            <div style={{ fontFamily: MONO, fontSize: 68, fontWeight: 900, color: C.green }}>258,674</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[2]} dir="up" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active >= 2 ? C.amber : C.violet} bg={active >= 2 ? C.hlBg : C.tintVioletBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="SOURCE & DATE · US ONLY" color={C.violet} size={22} solid />
            <div style={{ fontSize: 64 }}>📑📅</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          </Card>
        </Reveal>
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 19: Fact 2 — AI skills in all US postings */
export const S19: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text={s.steps[0].label} color={C.blue} size={22} solid />
            <div style={{ fontFamily: MONO, fontSize: 78, fontWeight: 900, color: C.blue }}>~2.5%</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text={s.steps[1].label} color={C.green} size={22} solid />
            <div style={{ fontFamily: MONO, fontSize: 78, fontWeight: 900, color: C.green }}>+55% ↑</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[2]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active >= 2 ? C.amber : C.rose} bg={active >= 2 ? C.hlBg : C.tintErrBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="⚠ GEOGRAPHY CHECK" color={C.rose} size={22} solid />
            <div style={{ fontSize: 72 }}>🇺🇸 ≠ 🇮🇳</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          </Card>
        </Reveal>
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S20: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Critical Thinking: How to Read Any Report Number"
    cards={[
      { icon: "📐", sub: "Definitions & samples vary between reports.", color: C.blue },
      { icon: "🚫", sub: "Market trends never promise an automatic offer.", color: C.rose },
      { icon: "🗓️", sub: "Verify who published it & how recent it is.", color: C.green },
    ]}
  />
);

export const S21: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;
export const S22: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;

export const S23: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.blue} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 2 RECAP · TOP SKILLS" color={C.blue} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>
            <Pill text="🐍 Python" color={C.blue} size={28} solid />
            <Pill text="🗄️ SQL" color={C.cyan} size={28} />
            <Pill text="📊 ML Basics" color={C.violet} size={28} />
            <Pill text="💬 LLM Apps" color={C.green} size={28} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES = [S16, S17, S18, S19, S20, S21, S22, S23];
