import React from "react";
import { C, MONO } from "../theme";
import { Card, CheckBanner, HeroTrioScene, Pill, Pop, Reveal, Sfx, StageHeading, StepChainScene, TryItSceneView, V1Props, sceneMeta } from "../ui";

/* SCENE 52: Programs and files together */
export const S52: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Putting Everything Together: Programs + Files"
    nodes={[
      { icon: "📄", sub: "Opens existing file from a folder", color: C.blue, pill: "1. INPUT FILE" },
      { icon: "⚙️", sub: "Edits, filters, or computes result", color: C.violet, pill: "2. PROCESS" },
      { icon: "💾", sub: "Writes brand-new file back to disk", color: C.green, pill: "3. OUTPUT FILE" },
    ]}
  />
);

/* SCENE 53: Example: a photo editor */
export const S53: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Photo Editor Pipeline: File In ➔ File Out"
    nodes={[
      { icon: "🖼️", sub: "Dark photo loaded as input", color: C.blue, pill: "READ" },
      { icon: "☀️", sub: "Increases brightness values", color: C.amber, pill: "BRIGHTEN" },
      { icon: "✨", sub: "Original untouched; new file saved!", color: C.green, pill: "SAVE NEW" },
    ]}
  />
);

export const S54: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 55: Where Python fits */
export const S55: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Where Python fits in the weeks ahead"
    cards={[
      { icon: "🐍", sub: "Clean language to talk to computers.", color: C.blue },
      { icon: "🧑‍💻", sub: "Soon YOU will build real small tools.", color: C.green },
      { icon: "🪜", sub: "Slow, gentle pace — never rushed.", color: C.amber },
    ]}
  />
);

/* SCENE 56: How to review this video — Timeline */
export const S56: React.FC<V1Props> = (p) => (
  <StepChainScene
    {...p}
    banner="Smart Memory Schedule — Keep Everything Fresh"
    nodes={[
      { icon: "📅", sub: "Quick 5-min recap tomorrow", color: C.blue, pill: "DAY 1" },
      { icon: "📆", sub: "Explain the 4 ideas aloud next week", color: C.violet, pill: "WEEK 1" },
      { icon: "🗓️", sub: "Locked into long-term memory!", color: C.green, pill: "MONTH 1" },
    ]}
  />
);

/* SCENE 57: Your next step */
export const S57: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Ready for the next step?"
    cards={[
      { icon: "🤖", sub: "Next video makes AI crystal clear.", color: C.blue },
      { icon: "🚫", sub: "Still zero setup or software needed!", color: C.amber },
      { icon: "📓", sub: "Keep notes for Video 2 ready.", color: C.green },
    ]}
  />
);

/* SCENE 58: Final recap — 4-Idea Summary Grid */
export const S58: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 175, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="🧠 IDEAS 1 & 2" color={C.blue} size={24} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintInfoInk, background: C.tintInfoBg, padding: "12px 18px", borderRadius: 14 }}>
              Exact Order ➔ Input ➔ Process ➔ Output
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={34} ring={active === 1 ? C.amber : C.violet} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Pill text="📁 IDEAS 3 & 4" color={C.violet} size={24} solid />
              <Pill text={s.steps[1].label} color={C.violet} size={20} />
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.tintVioletInk, background: C.tintVioletBg, padding: "12px 18px", borderRadius: 14 }}>
              notes.txt · Folder Tree · Exact Address
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[2]} dir="up" style={{ left: 96, top: 535, width: 1728 }}>
        <Card w={1728} h={175} pad={30} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : C.tintOkBg}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontSize: 52 }}>🐢✨</span>
              <span style={{ fontSize: 42, fontWeight: 900, color: C.ink }}>{s.steps[2].show}</span>
            </div>
            <Pill text={s.steps[2].label} color={C.green} size={24} solid />
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/* SCENE 59: Next: Video 2 — Warm Closing Banner */
export const S59: React.FC<V1Props> = ({ idx, dur }) => {
  const { s, L, f, badge } = sceneMeta(idx, dur, null);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={C.green} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 190, width: 1728 }}>
        <Pop at={L[0]}>
          <Card w={1728} h={560} ring={C.green} bg={C.tintOkBg} pad={46}>
            <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 26, textAlign: "center" }}>
              <div>
                <Pill text="NEXT · VIDEO 2 (V002)" size={28} color={C.green} solid />
              </div>
              <div style={{ fontSize: 60, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                What Is AI?
              </div>
              <div style={{ fontSize: 36, fontWeight: 700, color: C.tintOkInk }}>
                AI, Machine Learning, Deep Learning &amp; Generative AI in Simple Words
              </div>
              {f >= L[1] && (
                <Pop at={L[1]}>
                  <div
                    style={{
                      display: "inline-block",
                      marginTop: 8,
                      padding: "16px 40px",
                      borderRadius: 999,
                      background: C.hlBg,
                      border: `3px solid ${C.amber}`,
                      fontSize: 36,
                      fontWeight: 900,
                      color: C.ink,
                    }}
                  >
                    మళ్ళీ కలుద్దాం! See you slowly in Video 2! 👋
                  </div>
                </Pop>
              )}
            </div>
          </Card>
        </Pop>
      </div>
      <Sfx name="pop" at={L[0]} vol={0.3} />
      <Sfx name="chime" at={L[1] ?? L[0] + 60} vol={0.45} />
    </>
  );
};

export const CH6_SCENES = [S52, S53, S54, S55, S56, S57, S58, S59];
