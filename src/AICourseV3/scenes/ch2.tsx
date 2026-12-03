import React from "react";
import { C } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V3Props, sceneMeta } from "../ui";

export const S06: React.FC<V3Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Idea 1: Looking Behind Job Titles"
    nodes={[
      { icon: "🪪🪪", sub: "Dozens of names across postings", color: C.blue },
      { icon: "🔀", sub: "Daily tasks vary between companies", color: C.amber },
      { icon: "🧭", sub: "Master the 4 core buckets first", color: C.green },
    ]}
  />
);

const RoleShowcaseScene: React.FC<
  V3Props & {
    icon: string;
    roleTag: string;
    color: string;
    tools: string[];
    example: string;
  }
> = ({ idx, dur, speechFrames, icon, roleTag, color, tools, example }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 175, width: 720 }}>
        <Card w={720} h={525} pad={36} ring={color} style={{ display: "grid", alignContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text={roleTag} color={color} size={24} solid />
            <span style={{ fontSize: 56 }}>{icon}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {tools.map((t) => (
              <Pill key={t} text={t} color={color} size={24} />
            ))}
          </div>
          <div style={{ padding: "22px 26px", borderRadius: 20, background: `${color}12`, border: `2px solid ${color}40` }}>
            <div style={{ fontSize: 20, fontWeight: 900, color, marginBottom: 6 }}>REAL EXAMPLE</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>{example}</div>
          </div>
        </Card>
      </Reveal>

      <div style={{ position: "absolute", left: 856, top: 175, width: 968, display: "flex", flexDirection: "column", gap: 22 }}>
        {s.steps.map((st, k) => {
          const isCur = active === k;
          return (
            <Reveal key={k} at={L[k]} dir="right" style={{ width: 968 }}>
              <Card w={968} h={160} pad={26} ring={isCur ? C.amber : color} bg={isCur ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
                <div style={{ fontSize: 33, fontWeight: 900, color: C.ink, lineHeight: 1.28 }}>{st.show}</div>
                <Pill text={st.label} color={isCur ? C.amber : color} size={22} solid={isCur} />
              </Card>
            </Reveal>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S07: React.FC<V3Props> = (p) => (
  <RoleShowcaseScene {...p} icon="📊" roleTag="ROLE 1 · DATA ANALYST" color={C.blue} tools={["SQL", "Spreadsheets", "Charts"]} example="Weekly sales report showing why revenue rose or dropped." />
);

export const S08: React.FC<V3Props> = (p) => (
  <RoleShowcaseScene {...p} icon="🔬" roleTag="ROLE 2 · DATA SCIENTIST" color={C.cyan} tools={["Statistics", "Experiments", "Machine Learning"]} example="Predicting which customers may leave a service soon." />
);

export const S09: React.FC<V3Props> = (p) => (
  <RoleShowcaseScene {...p} icon="⚙️" roleTag="ROLE 3 · ML ENGINEER" color={C.violet} tools={["Strong Python", "Production ML", "Systems"]} example="Deploying & running a live ML model inside a busy website." />
);

export const S10: React.FC<V3Props> = (p) => (
  <RoleShowcaseScene {...p} icon="🤖" roleTag="ROLE 4 · AI ENGINEER" color={C.green} tools={["LLMs", "Data + Tools", "Testing"]} example="Building an assistant answering questions from company PDFs." />
);

export const S11: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="More Job Posting Titles & Two Key Words"
    cards={[
      { icon: "🪪", sub: "Common titles in new fresher job ads.", color: C.cyan },
      { icon: "🌱", sub: "New graduate or beginner with zero full-time history.", color: C.blue },
      { icon: "📄", sub: "The official job ad written by a company.", color: C.amber },
    ]}
  />
);

export const S12: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Golden Rule: Titles Differ, Daily Tasks Tell the Truth"
    cards={[
      { icon: "🔎", sub: "Check the bullet list of actual work first.", color: C.green },
      { icon: "⚖️", sub: 'One company\'s "Analyst" writes SQL; another\'s builds models.', color: C.amber },
      { icon: "🔁", sub: "Different names can describe the exact same work.", color: C.blue },
    ]}
  />
);

export const S13: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;
export const S14: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 15: Recap 4 Roles Grid */
export const S15: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const roles = [
    { role: "1. Data Analyst", sub: "What happened & why (SQL, charts)", c: C.blue, icon: "📊" },
    { role: "2. Data Scientist", sub: "Patterns, stats & experiments", c: C.cyan, icon: "🔬" },
    { role: "3. ML Engineer", sub: "Builds & runs live ML systems", c: C.violet, icon: "⚙️" },
    { role: "4. AI Engineer", sub: "Builds AI & LLM products", c: C.green, icon: "🤖" },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="up" style={{ left: 96, top: 155 }}>
        <Pill text={s.steps[0].show} size={28} solid color={s.accent} />
      </Reveal>
      <div style={{ position: "absolute", left: 96, top: 240, width: 1728, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {roles.map((r) => (
          <Reveal key={r.role} at={L[0]} dir="scale" style={{ width: "100%" }}>
            <Card w="100%" h={435} pad={30} ring={r.c} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
              <div style={{ fontSize: 64 }}>{r.icon}</div>
              <Pill text={r.role} color={r.c} size={22} solid />
              <div style={{ fontSize: 29, fontWeight: 800, color: C.ink, lineHeight: 1.3 }}>{r.sub}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES = [S06, S07, S08, S09, S10, S11, S12, S13, S14, S15];
