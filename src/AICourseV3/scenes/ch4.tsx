import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Reveal, Sfx, StageHeading, TryItSceneView, V3Props, sceneMeta } from "../ui";

/* SCENE 24: Fact 3 — Fresher hiring in India Dashboard */
export const S24: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 0 ? C.amber : C.rose} bg={active === 0 ? C.hlBg : C.tintErrBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="OVERALL FRESHER HIRING" color={C.rose} size={20} solid />
            <div style={{ fontFamily: MONO, fontSize: 74, fontWeight: 900, color: C.rose }}>-10% ↓</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="AI-LED FRESHER POSTS" color={C.green} size={20} solid />
            <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: C.green }}>~1% ➔ ~4%</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[2]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={36} ring={active >= 2 ? C.amber : C.violet} bg={active >= 2 ? C.hlBg : C.tintVioletBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="SOURCE · INDIA" color={C.violet} size={20} solid />
            <div style={{ fontSize: 64 }}>🇮🇳📑</div>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          </Card>
        </Reveal>
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 25: Which AI-led fresher roles? */
export const S25: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const items = [
    { role: "AI / ML Engineer", pct: "~28%", c: C.blue, wPct: "85%" },
    { role: "Data Analyst", pct: "~24%", c: C.cyan, wPct: "73%" },
    { role: "Prompt Engineer", pct: "~12%", c: C.violet, wPct: "42%" },
  ];
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gap: 24 }}>
        {items.map((it, k) => {
          const isCur = active === k;
          return (
            <Reveal key={it.role} at={L[k]} dir="right" style={{ width: 1728 }}>
              <Card w={1728} h={165} pad={24} ring={isCur ? C.amber : it.c} bg={isCur ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", gridTemplateColumns: "640px 1fr 180px", alignItems: "center", gap: 28 }}>
                <div>
                  <Pill text={s.steps[k].label} color={isCur ? C.amber : it.c} size={20} solid={isCur} />
                  <div style={{ fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8, lineHeight: 1.2 }}>{s.steps[k].show}</div>
                </div>
                <div style={{ height: 42, borderRadius: 999, background: C.surface, border: `2px solid ${C.border}`, overflow: "hidden", padding: 4 }}>
                  <div style={{ width: it.wPct, height: "100%", borderRadius: 999, background: it.c }} />
                </div>
                <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: it.c, textAlign: "right" }}>{it.pct}</div>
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

/* SCENE 26: Contracts and pay */
export const S26: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : C.tintInfoBg} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="OPENING TYPES" color={C.blue} size={22} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: C.blue }}>~1/3 Openings</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 1 ? C.amber : C.amber} bg={active === 1 ? C.hlBg : C.tintWarnBg} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="STARTING PAY RANGE" color={C.amber} size={22} solid />
              <Pill text={s.steps[1].label} color={C.amber} size={20} />
            </div>
            <div style={{ fontFamily: MONO, fontSize: 52, fontWeight: 900, color: C.amber }}>~2/3 &lt; ₹5 LPA</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={L[2]} dir="up" style={{ left: 96, top: 535, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active >= 2 ? C.amber : C.violet} bg={active >= 2 ? C.hlBg : C.tintVioletBg}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>📌 {s.steps[2].show}</span>
            <Pill text={s.steps[2].label} color={C.violet} size={24} solid />
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S27: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Source Warning: Read With Healthy Caution"
    cards={[
      { icon: "⚠", sub: "Course sellers benefit from job-market excitement.", color: C.rose },
      { icon: "🔍", sub: "Verify the primary foundit tracker directly.", color: C.blue },
      { icon: "🗓️", sub: "Logged transparently on 27 Nov 2026.", color: C.violet },
    ]}
  />
);

/* SCENE 28: Fact 4 — Cognizant & Pearson Estimates Dashboard */
export const S28: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
        <Reveal at={L[0]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="TASKS BY AI (EST.)" color={C.blue} size={20} solid />
            <div style={{ fontFamily: MONO, fontSize: 78, fontWeight: 900, color: C.blue }}>37%</div>
            <div style={{ fontSize: 31, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={34} ring={active === 1 ? C.amber : C.green} bg={active === 1 ? C.hlBg : C.tintOkBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="NEW ROLES EXPECTED" color={C.green} size={20} solid />
            <div style={{ fontFamily: MONO, fontSize: 78, fontWeight: 900, color: C.green }}>94%</div>
            <div style={{ fontSize: 31, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
          </Card>
        </Reveal>
        <Reveal at={L[2]} dir="scale" style={{ width: "100%" }}>
          <Card w="100%" h={495} pad={34} ring={active >= 2 ? C.amber : C.violet} bg={active >= 2 ? C.hlBg : C.tintVioletBg} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
            <Pill text="ESTIMATES · NOT GUARANTEES" color={C.violet} size={20} solid />
            <div style={{ fontSize: 64 }}>📰⏳</div>
            <div style={{ fontSize: 29, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</div>
          </Card>
        </Reveal>
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S29: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="How Entry-Level Work Is Shifting Today"
    cards={[
      { icon: "🤖", sub: "Automated scripts take basic repetitive chores.", color: C.amber },
      { icon: "🧐✅", sub: "Verifying results & fixing edge cases matters most.", color: C.green },
      { icon: "🎙️", sub: "Insight highlighted by Cognizant India leadership.", color: C.blue },
    ]}
  />
);

export const S30: React.FC<V3Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="The Honest Picture — Clear, Grounded & Hopeful"
    cards={[
      { icon: "⚖️", sub: "More competition & higher bar for beginners.", color: C.amber },
      { icon: "📈", sub: "Working proof with real numbers sets you apart.", color: C.blue },
      { icon: "🌱", sub: "Consistent skills + real projects build real odds.", color: C.green },
    ]}
  />
);

export const S31: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;
export const S32: React.FC<V3Props> = (p) => <TryItSceneView {...p} />;

export const S33: React.FC<V3Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.violet} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 3 RECAP · HONEST JOB PICTURE" color={C.violet} size={28} solid /></div>
          <div style={{ fontSize: 54, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
            <Pill text="⚖️ Tight Overall Market" color={C.rose} size={26} />
            <Pill text="📈 AI Share Growing" color={C.blue} size={26} />
            <Pill text="🛠️ Projects Make Proof" color={C.green} size={26} solid />
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES = [S24, S25, S26, S27, S28, S29, S30, S31, S32, S33];
