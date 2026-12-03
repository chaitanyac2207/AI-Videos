import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V3Props, sceneMeta } from "../ui";

export const S34: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Idea 4: What You Can Do — Proof Beats Promises"
    cards={[
      { icon: "🧾", sub: "Recruiters trust working evidence over claims.", color: C.blue },
      { icon: "🛠️", sub: "Each finished project demonstrates real skill.", color: C.green },
      { icon: "🐙", sub: "Host code on GitHub + write a clear README.", color: C.violet },
    ]}
  />
);

export const S35: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Anatomy of a Standout Portfolio Project"
    cards={[
      { icon: "🎯", sub: "Fixes something concrete people care about.", color: C.blue },
      { icon: "🗃️", sub: "Messy real-world files, not fake 5-row tables.", color: C.amber },
      { icon: "📏", sub: "Clear metric before vs after improvement.", color: C.green },
    ]}
  />
);

export const S36: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Steady Weekly Habits That Compound"
    cards={[
      { icon: "⌨️", sub: "Small regular sessions beat rare cramming.", color: C.blue },
      { icon: "🧩", sub: "Build debugging muscles brick by brick.", color: C.violet },
      { icon: "📓", sub: "Capture bugs fixed & key commands.", color: C.green },
    ]}
  />
);

export const S37: React.FC<V3Props> = (p) => (
  <StepChainScene
    {...p}
    banner="How to Read a Job Posting Without Stress"
    nodes={[
      { icon: "📋", sub: "What will I actually do daily?", color: C.blue, pill: "1. TASKS" },
      { icon: "✂️", sub: "Split core requirements from bonus extras", color: C.amber, pill: "2. MUST vs NICE" },
      { icon: "😌", sub: "Even seniors rarely match every line!", color: C.green, pill: "3. STAY CALM" },
    ]}
  />
);

export const S38: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Matching Your Interests to a Role"
    cards={[
      { icon: "📊", sub: "Curiosity + charts + SQL queries.", color: C.blue },
      { icon: "🧪", sub: "Statistics, hypotheses & modeling.", color: C.cyan },
      { icon: "🛠️", sub: "Building products, pipelines & APIs.", color: C.green },
    ]}
  />
);

/* Role Phases Helper */
const PhasesSplitScene: React.FC<
  V3Props & {
    roles: Array<{ role: string; phases: string; color: string; bg: string }>;
    banner: string;
  }
> = ({ idx, dur, speechFrames, roles, banner }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" style={{ left: 96, top: 155 }}>
        <Pill text={banner} size={28} solid color={s.accent} />
      </Reveal>
      <div style={{ position: "absolute", left: 96, top: 235, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
        {roles.map((r, k) => (
          <Reveal key={r.role} at={L[k]} dir="scale" style={{ width: "100%" }}>
            <Card w="100%" h={455} pad={36} ring={active === k ? C.amber : r.color} bg={active === k ? C.hlBg : r.bg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
              <div><Pill text={r.role} color={r.color} size={26} solid /></div>
              <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.ink, padding: "26px", borderRadius: 20, background: "#FFFFFF", border: `2.5px solid ${r.color}` }}>
                {r.phases}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: C.sub }}>
                {s.steps[k === 0 ? Math.min(active, 1) : 2].show}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S39: React.FC<V3Props> = (p) => (
  <PhasesSplitScene
    {...p}
    banner="Suggested Course Roadmap Phases — Pair 1"
    roles={[
      { role: "📊 DATA ANALYST", phases: "Phases 0, 1, 4 (+3)", color: C.blue, bg: C.tintInfoBg },
      { role: "🔬 DATA SCIENTIST", phases: "Phases 1, 3, 4, 5", color: C.cyan, bg: C.tintVioletBg },
    ]}
  />
);

export const S40: React.FC<V3Props> = (p) => (
  <PhasesSplitScene
    {...p}
    banner="Suggested Roadmap Phases — Pair 2 (Suggestion, Not a Rule)"
    roles={[
      { role: "⚙️ ML ENGINEER", phases: "Phases 1, 2, 5, 6, 8", color: C.violet, bg: C.tintVioletBg },
      { role: "🤖 AI ENGINEER", phases: "Phases 1, 2, 4, 7, 8", color: C.green, bg: C.tintOkBg },
    ]}
  />
);

export const S41: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;
export const S42: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;

export const S43: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.amber} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 4 RECAP · YOUR ACTIONS" color={C.amber} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>
            <Pill text="🛠️ Build Projects" color={C.green} size={26} solid />
            <Pill text="⌨️ Weekly Code" color={C.blue} size={26} />
            <Pill text="📋 Read Tasks Calmly" color={C.violet} size={26} />
            <Pill text="🎯 Pick a Role" color={C.amber} size={26} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES = [S34, S35, S36, S37, S38, S39, S40, S41, S42, S43];
